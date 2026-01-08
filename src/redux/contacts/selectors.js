import { createSelector } from '@reduxjs/toolkit';
import { selectNameFilter } from '../filters/selectors';

export const selectContacts = (state) => state.contacts.items;
export const selectIsLoading = (state) => state.contacts.isLoading;
export const selectError = (state) => state.contacts.error;

export const selectFilteredContacts = createSelector(
  [selectContacts, selectNameFilter],
  (contacts, nameFilter) => {
    return contacts.filter((contact) => {
      const nameMatch = contact.name
        .toLowerCase()
        .includes(nameFilter.toLowerCase());
      const numberMatch = contact.number
        .toLowerCase()
        .includes(nameFilter.toLowerCase());
      return nameMatch || numberMatch;
    });
  }
);
