import React, { useEffect, useState } from 'react';
import './MainPage.css';
import { Matrix } from '../../components/Matrix/Matrix';
import { useMain } from '../../hooks/useMain';
import { useAppDispatch, useAppSelector } from '../../hooks/hooks';
import { resetGameState } from '../../store/game/slice';
import { MenuBtn } from '../../components/MenuBtn/MenuBtn';
import { Menu } from '../MainMenuPage/Menu';
import { GamePage } from '../GamePage/GamePage';

export const MainPage = () => {

  const { matrix, isPlayer1 } = useAppSelector(state => state.game)
  const dispatch = useAppDispatch();
  const { isNumRepeated } = useMain();
  return (

    <>
      <Menu />
    </>

  );
};

// export default MainPage;