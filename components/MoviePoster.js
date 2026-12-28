import React from "react";
import styled from "styled-components/native";
import makePhotoUrl from "../utils/makePhotoUrl";

const Image = styled.Image`
  width: 110px;
  height: 160px;
  border-radius: 2.5px;
`;

const MoviePoster = ({ path }) => (
  <Image source={{ uri: makePhotoUrl(path) }} />
);

export default MoviePoster; 
