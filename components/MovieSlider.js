import React, { useEffect, useRef } from "react";
import { ScrollView } from "react-native";
import styled from "styled-components/native";
import Layout from "../constants/Layout";
import MovieSlide from "./MovieSlide";
import { BG_COLOR } from "../constants/Colors";

const SWIPER_HEIGHT = Layout.height / 3;

const View = styled.View`
  width: ${Layout.width}px;
  height: ${SWIPER_HEIGHT}px;
  background-color: ${BG_COLOR};
`;

const MovieSlider = ({ movies }) => {
  const scroller = useRef(null);
  const page = useRef(0);
  const slides = movies.filter(movie => movie.backdrop_path !== null);

  useEffect(() => {
    const timer = setInterval(() => {
      page.current = (page.current + 1) % Math.max(slides.length, 1);
      scroller.current?.scrollTo({ x: page.current * Layout.width });
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <ScrollView
      ref={scroller}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      style={{ height: SWIPER_HEIGHT }}
      onMomentumScrollEnd={({ nativeEvent }) => {
        page.current = Math.round(nativeEvent.contentOffset.x / Layout.width);
      }}
    >
      {slides.map(movie => (
        <View key={movie.id}>
          <MovieSlide
            overview={movie.overview}
            voteAvg={movie.vote_average}
            title={movie.title}
            id={movie.id}
            backgroundPhoto={movie.backdrop_path}
            posterPhoto={movie.poster_path}
          />
        </View>
      ))}
    </ScrollView>
  );
};

export default MovieSlider;
