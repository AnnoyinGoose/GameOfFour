import React from 'react';
import './Matrix.css';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { useMatrix } from '../../hooks/useMatrix';

// Компонет-матрица 
export const Matrix = () => {
  const { isPlayer1, matrix } = useSelector((state: RootState) => state.game);
  const { handleChangeSpot } = useMatrix();
  return (
    <>
      {matrix && matrix.map((item, i) => {
        return (
          <div key={i} className='column'>
            {item.map((it, index) => {
              return (
                <input key={index}
                  type='radio'
                  id={(String(i) + String(index))}
                  className={it == 1 ? 'radioBtnP1' : it == 2 ? "radioBtnP2" : "radioBtn"}
                  checked={(matrix[i][index] == 1 || matrix[i][index] == 2) ? true : false}
                  onChange={handleChangeSpot}
                  disabled={index + 1 == matrix[i].length ? false :
                    (matrix[i][index + 1] == 1 || matrix[i][index + 1] == 2) ? false :
                      true
                  }
                >
                </input>
              )
            })}
          </div>
        )
      })}
    </>
  )
}
