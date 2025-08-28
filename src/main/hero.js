import React, { useState } from "react";
import "./hero.css";
import rockImg from "../assets/rocky.png";
import paperImg from "../assets/paper.png";
import scissorImg from "../assets/scissor.png";
import rockWin from "../assets/win-lose-situation/rock-winner.png";
import rockLose from "../assets/win-lose-situation/rock-loser.png";
import paperWin from "../assets/win-lose-situation/paper-winner.png";
import paperLose from "../assets/win-lose-situation/paper-loser.png";
import scissorWin from "../assets/win-lose-situation/scissor-winner.png";
import scissorLose from "../assets/win-lose-situation/scissor-loser.png";

import clickSound from "../assets/sound-effect/button-394464.mp3";
import battleSound from "../assets/sound-effect/boxing-bell-1-232450.mp3";
import startSound from "../assets/sound-effect/bell-ring-390294.mp3";
import winSound from "../assets/sound-effect/video-game-whoosh-sound-effect-320172.mp3";
import loseSound from "../assets/sound-effect/shielding-game-sound-effect-379733.mp3";

function Hero({ playSound }) {
  const [choice, setChoice] = useState(null);
  const [name, setName] = useState("");
  const [result, setResult] = useState("");
  const [computerChoice, setComputerChoice] = useState(null);
  const [isGameActive, setIsGameActive] = useState(false);
  const [winner, setWinner] = useState(null);
  const [score, setScore] = useState({ player: 0, computer: 0 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isBattleActive, setIsBattleActive] = useState(false);

  const getWinLoseImg = (player, choice, isWinner) => {
    if (player === "Player") {
      if (choice === "rock") return isWinner ? rockWin : rockLose;
      if (choice === "paper") return isWinner ? paperWin : paperLose;
      if (choice === "scissors") return isWinner ? scissorWin : scissorLose;
    } else {
      if (choice === "rock") return isWinner ? rockWin : rockLose;
      if (choice === "paper") return isWinner ? paperWin : paperLose;
      if (choice === "scissors") return isWinner ? scissorWin : scissorLose;
    }
    return null;
  };

  const getWeaponImg = (choice) => {
    switch (choice) {
      case "rock":
        return rockImg;
      case "paper":
        return paperImg;
      case "scissors":
        return scissorImg;
      default:
        return null;
    }
  };

  const delayedDetermineWinner = (userChoice, randomChoice) => {
    setIsBattleActive(true);
    setTimeout(() => {
      determineWinner(userChoice, randomChoice);
      setIsBattleActive(false);
      setIsGameActive(false);
      setIsGameOver(true);
      playSound(battleSound);
    }, 8000);
  };

  const handleChoice = (userChoice) => {
    setChoice(userChoice);
    setIsGameActive(true);
    setIsGameOver(false);
    setResult("");
    setWinner(null);

    const randomChoice = ["rock", "paper", "scissors"][
      Math.floor(Math.random() * 3)
    ];
    setComputerChoice(randomChoice);

    playSound(startSound);
    delayedDetermineWinner(userChoice, randomChoice);
  };

  const determineWinner = (userChoice, computerChoice) => {
    if (userChoice === computerChoice) {
      setResult("It's a tie!");
    } else if (
      (userChoice === "rock" && computerChoice === "scissors") ||
      (userChoice === "paper" && computerChoice === "rock") ||
      (userChoice === "scissors" && computerChoice === "paper")
    ) {
      setResult(`${name} wins!`);
      setWinner(name || "Player");
      setScore((prev) => ({ ...prev, player: prev.player + 1 }));
      playSound(winSound);
    } else {
      setResult("Computer wins!");
      setWinner("Computer");
      setScore((prev) => ({ ...prev, computer: prev.computer + 1 }));
      playSound(loseSound);
    }
  };

  return (
    <div className="hero">
      {!isGameActive && !isGameOver && (
        <div className="hero-screen">
          <input
            type="text"
            className="hero-input"
            placeholder="Enter your name"
            value={name}
            onKeyUp={(e) => {
              if (e.key === "Enter") setIsGameActive(true);
            }}
            onChange={(e) => setName(e.target.value)}
          />
          <button
            className="start-btn"
            onClick={() => {
              setIsGameActive(true);
              playSound(clickSound);
            }}
            onMouseEnter={() => playSound(clickSound)}
          >
            Game Start
          </button>
        </div>
      )}

      {isGameActive && !isBattleActive && (
        <div className="hero-screen">
          <p className="hero-description hero-status">Choose your weapon</p>
          <div className="hero-buttons">
            <div
              className="weapon rock"
              onClick={() => handleChoice("rock")}
              onMouseEnter={() => playSound(clickSound)}
            >
              <img src={rockImg} alt="Rock" className="Myweapon" />
              <button onMouseEnter={() => playSound(clickSound)}>
                MR ROCKY
              </button>
            </div>
            <div
              className="weapon paper"
              onClick={() => handleChoice("paper")}
              onMouseEnter={() => playSound(clickSound)}
            >
              <img src={paperImg} alt="Paper" className="Myweapon" />
              <button onMouseEnter={() => playSound(clickSound)}>
                PAPER MAN
              </button>
            </div>
            <div
              className="weapon scissors"
              onClick={() => handleChoice("scissors")}
              onMouseEnter={() => playSound(clickSound)}
            >
              <img src={scissorImg} alt="Scissors" className="Myweapon" />
              <button onMouseEnter={() => playSound(clickSound)}>
                MR SCISSOR
              </button>
            </div>
          </div>
        </div>
      )}

      {isBattleActive && (
        <div className="hero-screen battle">
          <h2 className="battle-title">Battle</h2>
          <div className="battle-area">
            <div className="player-choice">
              <p className="player-name">{name || "Player"} </p>
              {choice && (
                <img
                  src={getWeaponImg(choice)}
                  alt={choice}
                  className="weaponChoosed"
                />
              )}
            </div>
            <div className="vs-text">VS</div>
            <div className="computer-choice">
              <p className="player-name">
                {["Max", "Luna", "Leo"][Math.floor(Math.random() * 3)]}
              </p>
              {computerChoice && (
                <img
                  src={getWeaponImg(computerChoice)}
                  alt={computerChoice}
                  className="weaponChoosed"
                />
              )}
            </div>
          </div>
        </div>
      )}

      {isGameOver && (
        <div className="hero-screen">
          <div className="hero-score">
            <p>
              {name || "Player"}'s Score: {score.player}
            </p>
            <p>Computer's Score: {score.computer}</p>
          </div>

          <div className="hero-result-section">
            <div className="winner-loser-container">
              {result === "It's a tie!" ? (
                <>
                  <div className="winner-box">
                    <p className="player-name">{name || "Player"}</p>
                    <img
                      src={getWeaponImg(choice)}
                      alt="tie-player"
                      className="winner-img"
                    />
                    <p className="label">Tie</p>
                  </div>
                  <div className="loser-box">
                    <p className="player-name">Computer</p>
                    <img
                      src={getWeaponImg(computerChoice)}
                      alt="tie-computer"
                      className="loser-img"
                    />
                    <p className="label">Tie</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="winner-box">
                    <p className="player-name">{winner || "Player"}</p>
                    <img
                      src={
                        winner === "Computer" || result === "It's a tie!"
                          ? getWinLoseImg("Computer", computerChoice, true)
                          : getWinLoseImg("Player", choice, true)
                      }
                      alt="winner"
                      className="winner-img"
                    />
                    <p className="label winner-label">
                      {result === "It's a tie!" ? " " : "Winner"}
                    </p>
                  </div>
                  <div className="loser-box">
                    <p className="player-name">
                      {winner === "Computer" ? name || "Player" : "Computer"}
                    </p>
                    <img
                      src={
                        winner === "Computer" || result === "It's a tie!"
                          ? getWinLoseImg("Player", choice, false)
                          : getWinLoseImg("Computer", computerChoice, false)
                      }
                      alt="loser"
                      className="loser-img"
                    />
                    <p className="label loser-label">
                      {result === "It's a tie!" ? " " : "Loser"}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="hero-reset">
            <button
              onClick={() => {
                setChoice(null);
                setComputerChoice(null);
                setResult("");
                setWinner(null);
                setIsGameOver(false);
                setIsGameActive(true);
                playSound(clickSound);
              }}
              onMouseEnter={() => playSound(clickSound)}
            >
              Next Round
            </button>
            <button
              onClick={() => {
                setScore({ player: 0, computer: 0 });
                setIsGameOver(false);
                setIsGameActive(false);
                setChoice(null);
                setComputerChoice(null);
                setResult("");
                setWinner(null);
                playSound(clickSound);
              }}
              onMouseEnter={() => playSound(clickSound)}
            >
              Reset Game
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Hero;
