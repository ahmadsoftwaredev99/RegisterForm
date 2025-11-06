import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../../config/firebase";

// For Create
export const createData = createAsyncThunk(
  "create/Data",
  async (validData, { rejectWithValue }) => {
    try {
      const collectionRef = collection(db, "usersData");
      const docRef = await addDoc(collectionRef, validData);
      console.log("Document written with ID: ", docRef.id);
      return validData;
    } catch (e) {
      console.error("Error adding document: ", e);
      return rejectWithValue(error);
    }
  }
);

// For Read

export const fetchingData = createAsyncThunk(
  "fetch/data",
  async (_, { rejectWithValue }) => {
    try {
      const responseRef = collection(db, "usersData");
      const docs = await getDocs(responseRef);
      let Data = [];
      docs.forEach((doc) => {
        Data.push({ id: doc.id, ...doc.data() });
      });
      // console.log(Data)
      return Data;
    } catch (error) {
      console.log("Error", error);
      return rejectWithValue(error);
    }
  }
);


// For Delete

export const deleteData = createAsyncThunk(
  "userData/delete",
  async (id, { rejectWithValue }) => {
    try {
      const deleteRef = doc(db, "usersData", id);
      await deleteDoc(deleteRef);
      return id;
    } catch (error) {
      console.log("Error", Error);
      return rejectWithValue(error);
    }
  }
);

//  For Update

export const updateUserData = createAsyncThunk(
  "update/user",
  async (updateData, { rejectWithValue }) => {
    try {
      const deleteRef = doc(db, "usersData", updateData.id);
      await updateDoc(deleteRef, updateData);
      return updateData;
    } catch (error) {
      console.log(error);
      return rejectWithValue(error);
    }
  }
);
// Real Time Update
export const fetchRealtimeData = () => (dispatch) => {
  try {
    const unsub = onSnapshot(collection(db, "usersData"), (docs) => {
      let data = [];
      docs.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });

      console.log(data)
      dispatch(setData(data))
    })

    return unsub
  } catch (error) {
    console.log(error);
  }
};
const userSlice = createSlice({
  name: "userSlice",
  initialState: {
    userData: [],
    updateUser: null,
  },

  reducers: {
    updatewithId: (state, action) => {
      let userData = state.userData.filter((doc) => doc.id === action.payload);
      state.updateUser = userData[0];
    },
    setData: (state, action) => {
      state.userData = action.payload
    },
  },
});

export const { updatewithId,setData } = userSlice.actions;

export default userSlice.reducer;
