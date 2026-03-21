import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { axiosInstance } from "../../axiosInstance";
import type { AdminLoginData, AdminLoginState } from "../../types/AdminLogin";
import axios from "axios";
import type { RootState } from "../../app/store";

const initialState: AdminLoginState = {
  contactData: null,
  status: "idle",
  error: null,
};

export const fetchAdmin = createAsyncThunk<
  AdminLoginData,
  void,
  { rejectValue: string }
>("admin/fetchAdmin", async (_, { rejectWithValue }) => {
  try {
    const res = await axiosInstance.get<AdminLoginData>("/admin");
    return res.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(
        error?.response?.data || "fetch failed in admin login",
      );
    }
    return rejectWithValue(String(error) || "Fetch failed in aadmin login");
  }
});

export const createAdminRegister = createAsyncThunk<
  AdminLoginData,
  AdminLoginData,
  { rejectValue: string }
>("admin/createAdminRegister", async (payload, { rejectWithValue }) => {
  try {
    const res = await axiosInstance.post<AdminLoginData>(
      "/admin/register",
      payload,
    );
    return res.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(
        error?.response?.data || "create failed in admin rejester",
      );
    }
    return rejectWithValue(String(error) || "create failed in admin rejester");
  }
});

export const createAdminLogin = createAsyncThunk<
  AdminLoginData,
  AdminLoginData,
  { rejectValue: string }
>("admin/createAdminLogin", async (payload, { rejectWithValue }) => {
  try {
    const res = await axiosInstance.post<AdminLoginData>(
      "/admin/login",
      payload,
    );
    return res.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(
        error?.response?.data || "create failed in admin login",
      );
    }
    return rejectWithValue(String(error) || "create failed in admin login");
  }
});

export const deleteAdmin = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>("admin/deleteAdmin", async (id, { rejectWithValue }) => {
  try {
    await axiosInstance.delete(`/admin/${id}`);
    return id;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(
        error?.response?.data || "delete failed in admin login",
      );
    }
    return rejectWithValue(String(error) || "delete failed in admin login");
  }
});

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    resetAdminLoginState: (state) => {
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder

      .addCase(fetchAdmin.pending, (state) => {
        state.status = "loading";
      })
      .addCase(
        fetchAdmin.fulfilled,
        (state, action: PayloadAction<AdminLoginData>) => {
          state.status = "succeeded";
          state.contactData = action.payload;
        },
      )
      .addCase(fetchAdmin.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Something went wrong";
      })

      .addCase(createAdminRegister.pending, (state) => {
        state.status = "loading";
      })
      .addCase(
        createAdminRegister.fulfilled,
        (state, action: PayloadAction<AdminLoginData>) => {
          state.status = "succeeded";
          state.contactData = action.payload;
        },
      )
      .addCase(createAdminRegister.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Something went wrong";
      })

      .addCase(createAdminLogin.pending, (state) => {
        state.status = "loading";
      })
      .addCase(
        createAdminLogin.fulfilled,
        (state, action: PayloadAction<AdminLoginData>) => {
          state.status = "succeeded";
          state.contactData = action.payload;
        },
      )
      .addCase(createAdminLogin.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Something went wrong";
      })

      .addCase(deleteAdmin.pending, (state) => {
        state.status = "loading";
      })
      .addCase(deleteAdmin.fulfilled, (state) => {
        state.status = "succeeded";
        state.contactData = null;
      })
      .addCase(deleteAdmin.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const selectAdmin = (state: RootState) => state.admin.contactData;
export const selectAdminLoading = (state: RootState) => state.admin.status;
export const selectAdminError = (state: RootState) => state.admin.error;
export default adminSlice.reducer;
