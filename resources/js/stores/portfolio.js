import axios from 'axios';
import { create } from 'zustand';

export const usePortfolioStore = create((set) => ({
    loading: true,
    error: null,
    profile: null,
    settings: {},
    skills: [],
    projects: [],
    experiences: [],
    educations: [],
    activeProject: null,
    fetchPortfolio: async () => {
        set({ loading: true, error: null });

        try {
            const [profile, settings, skills, projects, experiences, educations] = await Promise.all([
                axios.get('/api/profile'),
                axios.get('/api/settings'),
                axios.get('/api/skills'),
                axios.get('/api/projects'),
                axios.get('/api/experiences'),
                axios.get('/api/educations'),
            ]);

            set({
                loading: false,
                profile: profile.data.data,
                settings: settings.data.data,
                skills: skills.data.data,
                projects: projects.data.data,
                experiences: experiences.data.data,
                educations: educations.data.data,
            });
        } catch (error) {
            set({ loading: false, error: error?.message || 'Unable to load portfolio data.' });
        }
    },
    setActiveProject: (project) => set({ activeProject: project }),
}));
