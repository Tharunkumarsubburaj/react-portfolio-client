import axios from "axios";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { ProjectData, ProjectState } from "../../types/Project";
import { axiosInstance } from "../../axiosInstance";
import type { RootState } from "../../app/store";

const initialState: ProjectState = {
  projectData: null,
  status: "idle",
  error: null,
};

export const fetchProject = createAsyncThunk<
  ProjectData,
  void,
  { rejectValue: string }
>("project/fetchProject", async (_, { rejectWithValue }) => {
  try {
    const res = await axiosInstance.get<ProjectData>("/project");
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

export const createProject = createAsyncThunk<
  ProjectData,
  ProjectData,
  { rejectValue: string }
>("project/createproject", async (payload, { rejectWithValue }) => {
  try {
    const res = await axiosInstance.post<ProjectData>("/project", payload);
    return res.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(
        (error?.response?.data as string) || "create failed in project file",
      );
    }
    return rejectWithValue(
      (String(error) as string) || "create failed in project file",
    );
  }
});

export const updateProject = createAsyncThunk<
  ProjectData,
  ProjectData,
  { rejectValue: string }
>(
  "project/updateProject",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.patch<ProjectData>("/project", payload);
      return res.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(
          (error.response?.data as string) || "update failed in project file",
        );
      }
      return rejectWithValue(String(error) || "update failed in project file");
    }
  },
);

export const  deleteProject = createAsyncThunk<
    number,
    number,
    { rejectValue: string }
>("/project/deleteProject", async(id, { rejectWithValue } ) => {
    try {
        await axiosInstance.delete(`/project/${id}`);
        return id;
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            return rejectWithValue(
                (error?.response?.data as string) || "delete failed in project file",
            );
        }
        return rejectWithValue(String(error) || "delete failed in project file");
    }
})

const projectSlice = createSlice({
  name: "project",
  initialState,
  reducers: {
    resetProjectState: (state) => {
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProject.pending, (state) => {
        state.status = "loading";
      })
      .addCase(
        fetchProject.fulfilled,
        (state, action: PayloadAction<ProjectData>) => {
          state.status = "succeeded";
          state.projectData = action.payload;
        },
      )
      .addCase(fetchProject.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Something went wrong in Project files";
      })
      .addCase(createProject.pending, (state) => {
        state.status = "loading";
      })
      .addCase(
        createProject.fulfilled,
        (state, action: PayloadAction<ProjectData>) => {
          state.status = "succeeded";
          state.projectData = action.payload;
        },
      )
      .addCase(createProject.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Something went wrong in Project files";
      })
      .addCase(updateProject.pending, (state) => {
        state.status = "loading";
      })
      .addCase(updateProject.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.projectData = action.payload;
      })
      .addCase(updateProject.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "somthing went wrong in project file";
      })
      .addCase(deleteProject.pending, (state) => {
        state.status = "loading";
      })
      .addCase(deleteProject.fulfilled, (state) => {
        state.status = "succeeded";
        state.projectData = null;
      })
      .addCase(deleteProject.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "something went wrong in project files"
      })
  },
});

export const selectProject = (state: RootState) => state.project.projectData;
export const selectProjectLoading = (state: RootState) => state.project.status;
export const selectProjectError = (state: RootState) => state.project.error;

export default projectSlice.reducer;
