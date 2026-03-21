import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { axiosInstance } from "../../axiosInstance";
import axios from "axios";
import type { ContactData, ContactState } from "../../types/Contact";
import type { RootState } from "../../app/store";

const initialState: ContactState = {
  contactData: null,
  status: "idle",
  error: null,
};

export const fetchContact = createAsyncThunk<
  ContactData,
  void,
  { rejectValue: string }
>("contact/fetchContact", async (_, { rejectWithValue }) => {
  try {
    const res = await axiosInstance.get<ContactData>("/contact");
    return res.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(
        (error.response?.data as string) || "Fetch failed",
      );
    }
    return rejectWithValue(String(error) || "Fetch failed");
  }
});

export const createContact = createAsyncThunk<
  ContactData,
  ContactData,
  { rejectValue: string }
>("contact/createContact", async (payload, { rejectWithValue }) => {
  try {
    const res = await axiosInstance.post<ContactData>("/contact", payload);
    return res.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(
        (error.response?.data as string) || "Create failed",
      );
    }
    return rejectWithValue(String(error) || "Create failed");
  }
});

export const deleteContact = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>("contact/deleteContact", async (id, { rejectWithValue }) => {
  try {
    await axiosInstance.delete(`/contact/${id}`);
    return id;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(
        (error.response?.data as string) || "Delete failed",
      );
    }
    return rejectWithValue(String(error) || "Delete failed");
  }
});

const contactSlice = createSlice({
  name: "contact",
  initialState,
  reducers: {
    resetContactState: (state) => {
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder

      .addCase(fetchContact.pending, (state) => {
        state.status = "loading";
      })
      .addCase(
        fetchContact.fulfilled,
        (state, action: PayloadAction<ContactData>) => {
          state.status = "succeeded";
          state.contactData = action.payload;
        },
      )
      .addCase(fetchContact.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Something went wrong in Contact files";
      })

      .addCase(createContact.pending, (state) => {
        state.status = "loading";
      })
      .addCase(
        createContact.fulfilled,
        (state, action: PayloadAction<ContactData>) => {
          state.status = "succeeded";
          state.contactData = action.payload;
        },
      )
      .addCase(createContact.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Something went wrong";
      })

      .addCase(deleteContact.pending, (state) => {
        state.status = "loading";
      })
      .addCase(deleteContact.fulfilled, (state) => {
        state.status = "succeeded";
        state.contactData = null;
      })
      .addCase(deleteContact.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const selectContact = (state: RootState) => state.contact.contactData;
export const selectContactLoading = (state: RootState) => state.contact.status;
export const selectContactError = (state: RootState) => state.contact.error;
export default contactSlice.reducer;
