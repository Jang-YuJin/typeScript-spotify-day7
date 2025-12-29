import React from 'react'
import './PlaylistHead.style.css'
import { GetPlaylistRequest } from '../../../../models/playlist'
import { Navigate, useParams } from 'react-router';
import useGetPlaylist from '../../../../hooks/useGetPlaylist';
import { Grid } from '@mui/material';
import Loading from '../../../../common/components/loading/Loading';
import MusicNoteIcon from '@mui/icons-material/MusicNote';

const PlaylistHead = () => {
  const {id} = useParams<{id: string}>();

  if(id === undefined){
    return <Navigate to={'/'}></Navigate>
  }

  const {data: playlist, isLoading} = useGetPlaylist({playlistId: id});
  console.log('ddd: ', playlist);

  if(isLoading){
    return <Loading></Loading>
  }

  return (
    <Grid className='playlistHeadContainer' container spacing={2}>
      <Grid size={{xl: 2, lg: 3, md: 4, sm: 12, xs: 12}} display={'flex'} flexDirection={'column'} alignItems={'center'}>
        {playlist?.images?.[0]
        ? <img className='playlistHeadImg' src={playlist.images[0].url}></img>
        : <div className='playlistHeadNoImg'><MusicNoteIcon></MusicNoteIcon></div>}
      </Grid>
      <Grid size={{xl: 10, lg: 9, md: 8, sm: 12, xs: 12}}>
        <Grid size={12} style={{ minHeight: '100%' }} display={'flex'} flexDirection={'column'} justifyContent={'center'}>
              <div>{playlist?.public ? '공개 플레이리스트' : '비공개 플레이리스트'}</div>
              <span className='playlistHeadName'>{playlist?.name}</span>
              <div className='playlistHeadinfoContainer'>
                <img className='playlistHeadLogoImg' src={'/Spotify_Primary_Logo_RGB_Green.png'}></img>
                <span>{playlist?.owner?.display_name ? playlist?.owner?.display_name : 'unknown'}</span>
                {playlist?.followers.total === 0 || playlist?.followers.total === undefined 
                ? '' 
                : <span>
                    <span className='dot'> • </span>
                    <span>{'저장 횟수: ' + playlist?.followers.total.toLocaleString('ko-KR')}</span>
                  </span>}
                <span className='dot'> • </span>
                <span>{playlist?.tracks?.total}곡</span>
              </div>
        </Grid>
      </Grid>
    </Grid>
  )
}

export default PlaylistHead
