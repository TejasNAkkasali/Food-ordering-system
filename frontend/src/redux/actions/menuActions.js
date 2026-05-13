import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utils/api";

// GET MENUS
export const getMenus = createAsyncThunk(
  "menu/getMenus",
  async (restaurantId, { rejectWithValue }) => {
    try {
      const { data } = await api.get(`/v1/eats/menus?restaurant=${restaurantId}`);

      return {
        menu: data.menus,
        menuId: data.menus?.[0]?._id || null,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

// CREATE MENU
export const createMenu = createAsyncThunk(
  "menu/createMenu",
  async (menuData, { rejectWithValue }) => {
    try {
      const { data } = await api.post(`/v1/eats/menus`, menuData);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

// ADD ITEM
export const addItemToMenu = createAsyncThunk(
  "menu/addItemToMenu",
  async ({ menuId, itemData }, { rejectWithValue }) => {
    try {
      const { data } = await api.post(
        `/v1/eats/menus/${menuId}/items`,
        itemData
      );
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);