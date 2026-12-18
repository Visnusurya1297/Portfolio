import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  activeSection: 'home',
  mobileMenuOpen: false,
  selectedProjectFilter: 'All',
  resumeModalOpen: false,
  contactSubmission: {
    submitted: false,
    senderName: '',
  },
};

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {
    setActiveSection(state, action) {
      state.activeSection = action.payload;
    },
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    closeMobileMenu(state) {
      state.mobileMenuOpen = false;
    },
    setProjectFilter(state, action) {
      state.selectedProjectFilter = action.payload;
    },
    openResumeModal(state) {
      state.resumeModalOpen = true;
    },
    closeResumeModal(state) {
      state.resumeModalOpen = false;
    },
    submitContactMessage(state, action) {
      state.contactSubmission = {
        submitted: true,
        senderName: action.payload.name,
      };
    },
    resetContactSubmission(state) {
      state.contactSubmission = {
        submitted: false,
        senderName: '',
      };
    },
  },
});

export const {
  setActiveSection,
  toggleMobileMenu,
  closeMobileMenu,
  setProjectFilter,
  openResumeModal,
  closeResumeModal,
  submitContactMessage,
  resetContactSubmission,
} = portfolioSlice.actions;

export default portfolioSlice.reducer;
