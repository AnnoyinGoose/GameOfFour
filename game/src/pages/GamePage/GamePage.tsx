import React, { useEffect, useState } from 'react';
import './GamePage.css';
import { Matrix } from '../../components/Matrix/Matrix';
import { useMain } from '../../hooks/useMain';
import { useAppDispatch, useAppSelector } from '../../hooks/hooks';
import { resetGameState } from '../../store/game/slice';
import { MenuBtn } from '../../components/MenuBtn/MenuBtn';
import { SquareBtn } from '../../components/SquareBtn/SquareBtn';
import { changePage } from '../../store/navigation/slice';
import { ModalInfo } from '../../components/ModalInfo/ModalInfo';

export const GamePage = () => {

  const { matrix, isPlayer1 } = useAppSelector(state => state.game)
  const dispatch = useAppDispatch();
  const { isNumRepeated, handleGoBack, handleClickModal, handleRefresh, } = useMain();

  return (
    <>
      <div className='mainPage'>
        <div className='uiField'> {/* indicators block*/}
          <div className='btnDiv'>
            <SquareBtn image='refresh' text="Меню" handleClick={() => handleRefresh()} />
            <SquareBtn image='arrow-left' text="Меню" handleClick={() => handleGoBack()} />

          </div>
        </div>
        <div className='playground'>
          <div className='gameField'> {/* game block*/}
            <Matrix />
          </div>
          <p className={isPlayer1 ? 'currentMove1' : 'currentMove2'}>Ход Игрока {isPlayer1 ? 1 : 2}</p>
        </div>
        <div className='uiField'> {/* controls block*/}
        </div>
      </div>
      <ModalInfo handleClick={handleClickModal} />

    </>

  );
};

// export default MainPage;