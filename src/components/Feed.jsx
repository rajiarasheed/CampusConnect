import {  Box } from '@mui/material'
import { Post } from './Post'


export const Feed = () => {
  return (
    <Box flex={1} p={2}>
      <Post />
      <Post />
       <Post />
      <Post />
    </Box>
  )
}
