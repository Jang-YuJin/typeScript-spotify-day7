import { GetCurrentUserPlaylistsRequest, GetCurrentUserPlaylistsResponse, GetPlaylistRequest, Playlist } from "../models/playlist";
import api from "../utils/api";

export const getCurrentUserPlaylists = async({limit, offset}: GetCurrentUserPlaylistsRequest): Promise<GetCurrentUserPlaylistsResponse> => {
    try {
        const response = await api.get('/me/playlists', {
            params: {limit, offset}
        });

        return response.data;
    } catch (error) {
        throw new Error('Fail to fetch user playlists!');
    }
};

export const getPalylist = async(params: GetPlaylistRequest): Promise<Playlist> => {
    try {
        const response = await api.get(`/playlists/${params.playlistId}`, {
            params
        });
        
        return response.data;
    } catch (error) {
        throw new Error('Fail to fetch playlist detail!');
    }
};