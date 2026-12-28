# WH Movies

TMDB API로 영화와 TV 프로그램을 둘러보고 검색하는 React Native 앱입니다. 노마드 코더 강의를 따라 만들었으며, Expo SDK 58과 React Navigation 7을 사용합니다.

화면: Movies, TV, Search, Detail

## 실행

```bash
yarn install
cp .env.example .env
yarn start
```

`.env`의 `EXPO_PUBLIC_TMDB_API_KEY`에 [TMDB](https://www.themoviedb.org/settings/api) API 키를 넣어야 합니다. 이 값은 앱 번들에 포함됩니다.
