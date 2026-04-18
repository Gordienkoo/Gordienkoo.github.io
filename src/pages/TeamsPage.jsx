import React, { useState } from 'react';
import Header from '../components/Header';
import TeamSelector from '../components/TeamSelector';
import PositionFilter from '../components/PositionFilter';
import PlayerCard from '../components/PlayerCard';
import PlayerModal from '../components/PlayerModal';
import './TeamsPage.css';

function App() {
  const [selectedTeam, setSelectedTeam] = useState('СОЛЯРИС');
  const [selectedPosition, setSelectedPosition] = useState('ВСЕ');
  // Добавление состояний для модал окон карточек игроков
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  // Заглушка данных игроков
  const players = [
    { id: 1, team: 'СОЛЯРИС',number: 2, surname: 'ЖАНАКАЕВА', name: 'АНАРА', position: 'Связующий', faculty: 'Другое', year: '2003', color: 'var(--color-primary-darkest)', photo1: '/images/players/solaris/solaris.png', photo2: '/images/players/solaris/solaris_bel.png' },
    { id: 2, team: 'СОЛЯРИС', number: 3, surname: 'ПАНАСЕНКО', name: 'КСЕНИЯ', position: 'Доигровщик', faculty: 'Географический', year: '2005', color: 'var(--color-secondary-dark)', photo1: '/images/players/solaris/solaris.png', photo2: '/images/players/solaris/solaris_bel.png' },
    { id: 3, team: 'СОЛЯРИС', number: 5, surname: 'КОЗЛОВА', name: 'АНАСТАСИЯ', position: 'Диагональный', faculty: 'Выпускница', year: '2003', color: 'var(--color-primary-darkest)', photo1: '/images/players/solaris/kozlova_1.jpg', photo2: '/images/players/solaris/kozlova_2.jpg' },
    { id: 4, team: 'СОЛЯРИС', number: 6, surname: 'ЧЕРКАСОВА', name: 'ДАРЬЯ', position: 'Доигровщик', faculty: 'ИИиМО', year: '2008', color: 'var(--color-secondary-dark)', photo1: '/images/players/solaris/solaris.png', photo2: '/images/players/solaris/solaris_bel.png' },
    { id: 5, team: 'СОЛЯРИС', number: 8, surname: 'ГОРЯЕВА', name: 'ВАЛЕРИЯ', position: 'Доигровщик', faculty: 'Механико-математический', year: '2006', color: 'var(--color-primary-darkest)', photo1: '/images/players/solaris/solaris.png', photo2: '/images/players/solaris/solaris_bel.png' },
    { id: 6, team: 'СОЛЯРИС', number: 10, surname: 'ПРИКАЗЧИКОВА', name: 'АНАСТАСИЯ', position: 'Либеро', faculty: 'Экономический', year: '2007', color: 'var(--color-secondary-dark)', photo1: '/images/players/solaris/prikazchikova_1.JPG', photo2: '/images/players/solaris/prikazchikova_2.JPG' },
    { id: 7, team: 'СОЛЯРИС', number: 11, surname: 'ФАХРЕТДИНОВА', name: 'АЗАЛИЯ', position: 'Центральный блокирующий', faculty: 'ФФКиС', year: '2006', color: 'var(--color-primary-darkest)', photo1: '/images/players/solaris/fahretdinova_1.jpg', photo2: '/images/players/solaris/fahretdinova_2.jpg' },
    { id: 8, team: 'СОЛЯРИС', number: 15, surname: 'ЧЕПУРНАЕВА', name: 'ВЕРОНИКА', position: 'Доигровщик', faculty: 'Механико-математический', year: '2007', color: 'var(--color-secondary-dark)', photo1: '/images/players/solaris/solaris.png', photo2: '/images/players/solaris/solaris_bel.png' },
    { id: 9, team: 'СОЛЯРИС', number: 16, surname: 'ГОРЕМЫКИНА', name: 'ЮЛИЯ', position: 'Центральный блокирующий', faculty: 'Юридический', year: '2007', color: 'var(--color-primary-darkest)', photo1: '/images/players/solaris/solaris.png', photo2: '/images/players/solaris/solaris_bel.png' },
    { id: 10, team: 'СОЛЯРИС', number: 21, surname: 'ЗАМКОВА', name: 'МАРИЯ', position: 'Центральный блокирующий', faculty: 'ФФКиС', year: '2002', color: 'var(--color-secondary-dark)', photo1: '/images/players/solaris/zamkova_1.JPG', photo2: '/images/players/solaris/zamkova_2.JPG' },
    { id: 11, team: 'СОЛЯРИС', number: 22, surname: 'СУСЛИКОВА', name: 'ДАРЬЯ', position: 'Связующий', faculty: 'ППиСО', year: '2006', color: 'var(--color-primary-darkest)', photo1: '/images/players/solaris/solaris.png', photo2: '/images/players/solaris/solaris_bel.png' },
    { id: 12, team: 'СОЛЯРИС', number: 23, surname: 'ШЕСТАКОВА', name: 'ОЛЬГА', position: 'Центральный блокирующий', faculty: 'Биологический', year: '2006', color: 'var(--color-secondary-dark)', photo1: '/images/players/solaris/shestakova_1.JPG', photo2: '/images/players/solaris/shestakova_2.JPG' },
    { id: 13, team: 'СОЛЯРИС', number: 25, surname: 'КУЗНЕЦОВА', name: 'АНАСТАСИЯ', position: 'Доигровщик', faculty: 'ИИиМО', year: '2007', color: 'var(--color-primary-darkest)', photo1: '/images/players/solaris/solaris.png', photo2: '/images/players/solaris/solaris_bel.png' },

    { id: 101, team: 'ВЕГА', number: 4, surname: 'ВЕРЕТЕННИКОВА', name: 'АНАСТАСИЯ', position: 'Центральный блокирующий', faculty: 'ФМиМТ', year: '2006', color: 'var(--color-primary-darkest)', photo1: '/images/players/vega/veretennikova_1.JPG', photo2: '/images/players/vega/veretennikova_2.JPG' },
    { id: 102, team: 'ВЕГА', number: 6, surname: 'ХОХЛОВА', name: 'ДАРЬЯ', position: 'Связующий', faculty: 'Механико-математический', year: '2006', color: 'var(--color-secondary-dark)', photo1: '/images/players/vega/hohlova_1.JPG', photo2: '/images/players/vega/hohlova_2.JPG' },
    { id: 103, team: 'ВЕГА', number: 7, surname: 'КУЛДАШЕВА', name: 'АРИНА', position: 'Либеро', faculty: 'ФМИиЕНД', year: '2007', color: 'var(--color-primary-darkest)', photo1: '/images/players/vega/kuldasheva_1.JPG', photo2: '/images/players/vega/kuldasheva_2.JPG' },
    { id: 104, team: 'ВЕГА', number: 8, surname: 'ЧИГИРЕВА', name: 'АНЖЕЛА', position: 'Доигровщик', faculty: 'ППиСО', year: '2004', color: 'var(--color-secondary-dark)', photo1: '/images/players/vega/chigireva_1.JPG', photo2: '/images/players/vega/chigireva_2.JPG' },
    { id: 105, team: 'ВЕГА', number: 9, surname: 'АНДРЕЕВА', name: 'ВИКТОРИЯ', position: 'Доигровщик', faculty: 'Биологический', year: '2002', color: 'var(--color-primary-darkest)', photo1: '/images/players/vega/andreeva_1.JPG', photo2: '/images/players/vega/andreeva_2.JPG' },
    { id: 106, team: 'ВЕГА', number: 10, surname: 'БРЫШКИНА', name: 'ИРИНА', position: 'Доигровщик', faculty: 'Экономический', year: '2007', color: 'var(--color-secondary-dark)', photo1: '/images/players/vega/brishkina_1.JPG', photo2: '/images/players/vega/brishkina_2.JPG' },
    { id: 107, team: 'ВЕГА', number: 13, surname: 'РЯБОКОНЕНКО', name: 'МИЛЕНА', position: 'Либеро', faculty: 'ФМИиЕНД', year: '2003', color: 'var(--color-primary-darkest)', photo1: '/images/players/vega/vega.png', photo2: '/images/players/vega/vega_bel.png' },
    { id: 108, team: 'ВЕГА', number: 14, surname: 'ХОРУНЖАЯ', name: 'ДАРЬЯ', position: 'Центральный блокирующий', faculty: 'ППиСО', year: '2004', color: 'var(--color-secondary-dark)', photo1: '/images/players/vega/vega.png', photo2: '/images/players/vega/vega_bel.png' },
    { id: 109, team: 'ВЕГА', number: 15, surname: 'ГОРДИЕНКО', name: 'ВАРВАРА', position: 'Диагональный', faculty: 'Механико-математический', year: '2003', color: 'var(--color-primary-darkest)', photo1: '/images/players/vega/vega.png', photo2: '/images/players/vega/vega_bel.png' },
    { id: 110, team: 'ВЕГА', number: 18, surname: 'СИДОРОВА', name: 'СОФИЯ', position: 'Диагональный', faculty: 'Другое', year: '2005', color: 'var(--color-secondary-dark)', photo1: '/images/players/vega/vega.png', photo2: '/images/players/vega/vega_bel.png' },
    { id: 111, team: 'ВЕГА', number: 24, surname: 'АИШЕВА', name: 'АЛИНА', position: 'Центральный блокирующий', faculty: 'ФМиМТ', year: '2005', color: 'var(--color-primary-darkest)', photo1: '/images/players/vega/vega.png', photo2: '/images/players/vega/vega_bel.png' },
    { id: 112, team: 'ВЕГА', number: 0, surname: 'СЕЙТОВА', name: 'САБРИНА', position: 'Доигровщик', faculty: 'Другое', year: '2009', color: 'var(--color-secondary-dark)', photo1: '/images/players/vega/vega.png', photo2: '/images/players/vega/vega_bel.png' },

    { id: 201, team: 'РИГЕЛЬ', number: 1, surname: 'КУЛИКОВА', name: 'ЕЛИЗАВЕТА', position: 'Доигровщик', faculty: 'ФФКиС', year: '2007', color: 'var(--color-primary-darkest)', photo1: '/images/players/rigel/rigel.png', photo2: '/images/players/rigel/rigel_bel.png' },
    { id: 202, team: 'РИГЕЛЬ', number: 2, surname: 'НИЩЕНКОВА', name: 'КРИСТИНА', position: 'Диагональный', faculty: 'КНиИТ', year: '2006', color: 'var(--color-secondary-dark)', photo1: '/images/players/rigel/rigel.png', photo2: '/images/players/rigel/rigel_bel.png' },
    { id: 203, team: 'РИГЕЛЬ', number: 3, surname: 'ШУШВАЛ', name: 'МАРИЯ', position: 'Доигровщик', faculty: 'ФМиМТ', year: '2007', color: 'var(--color-primary-darkest)', photo1: '/images/players/rigel/rigel.png', photo2: '/images/players/rigel/rigel_bel.png' },
    { id: 204, team: 'РИГЕЛЬ', number: 4, surname: 'ПЕРФИЛОВА', name: 'АНАСТАСИЯ', position: 'Связующий', faculty: 'ППиСО', year: '2006', color: 'var(--color-secondary-dark)', photo1: '/images/players/rigel/rigel.png', photo2: '/images/players/rigel/rigel_bel.png' },
    { id: 205, team: 'РИГЕЛЬ', number: 5, surname: 'КОВАЛЕВА', name: 'ЕЛИЗАВЕТА', position: 'Доигровщик', faculty: 'Экономический', year: '2004', color: 'var(--color-primary-darkest)', photo1: '/images/players/rigel/rigel.png', photo2: '/images/players/rigel/rigel_bel.png' },
    { id: 206, team: 'РИГЕЛЬ', number: 6, surname: 'ФРОЛОВА', name: 'АНАСТАСИЯ', position: 'Центральный блокирующий', faculty: 'ФГДРиИЯ', year: '2006', color: 'var(--color-secondary-dark)', photo1: '/images/players/rigel/rigel.png', photo2: '/images/players/rigel/rigel_bel.png' },
    { id: 207, team: 'РИГЕЛЬ', number: 7, surname: 'ОВЕЧКИНА', name: 'ДАРЬЯ', position: 'Связующий', faculty: 'Экономический', year: '2006', color: 'var(--color-primary-darkest)', photo1: '/images/players/rigel/rigel.png', photo2: '/images/players/rigel/rigel_bel.png' },
    { id: 208, team: 'РИГЕЛЬ', number: 9, surname: 'КАЗАЧКОВА', name: 'КИРА', position: 'Либеро', faculty: 'Экономический', year: '2006', color: 'var(--color-secondary-dark)', photo1: '/images/players/rigel/rigel.png', photo2: '/images/players/rigel/rigel_bel.png' },
    { id: 209, team: 'РИГЕЛЬ', number: 15, surname: 'ГНУСАРЕВА', name: 'АННА', position: 'Центральный блокирующий', faculty: 'Выпускница', year: '2004', color: 'var(--color-primary-darkest)', photo1: '/images/players/rigel/rigel.png', photo2: '/images/players/rigel/rigel_bel.png' },
    { id: 210, team: 'РИГЕЛЬ', number: 18, surname: 'НАСИБУЛЛИНА', name: 'АЛЬФИЯ', position: 'Доигровщик', faculty: 'ИФИЖ', year: '2007', color: 'var(--color-secondary-dark)', photo1: '/images/players/rigel/rigel.png', photo2: '/images/players/rigel/rigel_bel.png' },

    { id: 301, team: 'СИРИУС', number: 1, surname: 'ШАРАБАРИНА', name: 'ТАТЬЯНА', position: 'Диагональный', faculty: 'Биологический', year: '2002', color: 'var(--color-primary-darkest)', photo1: '/images/players/sirius/sirius.png', photo2: '/images/players/sirius/sirius_bel.png' },
    { id: 302, team: 'СИРИУС', number: 2, surname: 'ЕРМИЛОВА', name: 'СОФЬЯ', position: 'Связующий', faculty: 'Экономический', year: '2007', color: 'var(--color-secondary-dark)', photo1: '/images/players/sirius/sirius.png', photo2: '/images/players/sirius/sirius_bel.png' },
    { id: 303, team: 'СИРИУС', number: 3, surname: 'ПРЕСНЯКОВА', name: 'ДАРЬЯ', position: 'Центральный блокирующий', faculty: 'ППиСО', year: '2004', color: 'var(--color-primary-darkest)', photo1: '/images/players/sirius/sirius.png', photo2: '/images/players/sirius/sirius_bel.png' },
    { id: 304, team: 'СИРИУС', number: 5, surname: 'КИСАРЕВА', name: 'ВИКТОРИЯ', position: 'Либеро', faculty: 'ФГДРиИЯ', year: '2004', color: 'var(--color-secondary-dark)', photo1: '/images/players/sirius/sirius.png', photo2: '/images/players/sirius/sirius_bel.png' },
    { id: 305, team: 'СИРИУС', number: 6, surname: 'МУРТАЗИНА', name: 'АМИНА', position: 'Доигровщик', faculty: 'ППиСО', year: '2005', color: 'var(--color-primary-darkest)', photo1: '/images/players/sirius/sirius.png', photo2: '/images/players/sirius/sirius_bel.png' },
    { id: 306, team: 'СИРИУС', number: 7, surname: 'КУДРЯВЦЕВА', name: 'КАРИНА', position: 'Центральный блокирующий', faculty: 'Социалогический', year: '2004', color: 'var(--color-secondary-dark)', photo1: '/images/players/sirius/sirius.png', photo2: '/images/players/sirius/sirius_bel.png' },
    { id: 307, team: 'СИРИУС', number: 8, surname: 'АНОШИНА', name: 'ДАРЬЯ', position: '?', faculty: '?', year: '2002', color: 'var(--color-primary-darkest)', photo1: '/images/players/sirius/sirius.png', photo2: '/images/players/sirius/sirius_bel.png' },
    { id: 308, team: 'СИРИУС', number: 9, surname: 'ШАПИНСКАЯ', name: 'ПОЛИНА', position: 'Доигровщик', faculty: 'Экономический', year: '2005', color: 'var(--color-secondary-dark)', photo1: '/images/players/sirius/sirius.png', photo2: '/images/players/sirius/sirius_bel.png' },
    { id: 309, team: 'СИРИУС', number: 11, surname: 'МАТВИЕВСКАЯ', name: 'ЕКАТЕРИНА', position: 'Центральный блокирующий', faculty: 'ФМиЕНД', year: '2007', color: 'var(--color-primary-darkest)', photo1: '/images/players/sirius/sirius.png', photo2: '/images/players/sirius/sirius_bel.png' },
    { id: 310, team: 'СИРИУС', number: 13, surname: 'ПУЖАЙКИНА', name: 'АЛЕКСАНДРА', position: 'Диагональный', faculty: 'ИИиМО', year: '2007', color: 'var(--color-secondary-dark)', photo1: '/images/players/sirius/sirius.png', photo2: '/images/players/sirius/sirius_bel.png' },
    { id: 311, team: 'СИРИУС', number: 14, surname: 'ЕГОРОЧКИНА', name: 'КРИСТИНА', position: 'Связующий', faculty: 'ФГДРиИЯ', year: '2004', color: 'var(--color-primary-darkest)', photo1: '/images/players/sirius/sirius.png', photo2: '/images/players/sirius/sirius_bel.png' },
    { id: 312, team: 'СИРИУС', number: 0, surname: 'СТОЛЯРОВА', name: 'АЛЕКСАНДРА', position: 'Связующий', faculty: '?', year: '?', color: 'var(--color-secondary-dark)', photo1: '/images/players/sirius/sirius.png', photo2: '/images/players/sirius/sirius_bel.png' }
  ];

  // позиции игроков в верхний регистр для сравнения
  const normalizePosition = (pos) => pos?.toUpperCase() || '';

  // Фильтрация игроков по позициям
  const filteredPlayers = players.filter((player) => {
    const isCorrectTeam = player.team === selectedTeam;
    const isCorrectPosition = selectedPosition === 'ВСЕ' || normalizePosition(player.position) === selectedPosition;
    return isCorrectTeam && isCorrectPosition;
  });

  // Функция открытия окон
  const openPlayerModal = (player) => {
    setSelectedPlayer(player);
  };
  // Функция закрытия
  const closePlayerModal = () => {
    setSelectedPlayer(null);
  };

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <h1 className="page-title">КОМАНДЫ</h1>
        <TeamSelector onTeamChange={setSelectedTeam} />
        <PositionFilter onPositionChange={setSelectedPosition} />
        <div className="players-grid">
          {filteredPlayers.map((player) => (
            <div
              key={player.id}
              onClick={() => openPlayerModal(player)}
              style={{ cursor: 'pointer' }}
            >
              <PlayerCard {...player} />
            </div>
          ))}
        </div>
      </main>

      {/* Модальное окно */}
      {selectedPlayer && (
        <PlayerModal player={selectedPlayer} onClose={closePlayerModal} />
      )}
    </div>

    
  );
}

export default App;