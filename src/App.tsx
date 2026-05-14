import React from 'react';
import { useGame } from './hooks/useGame';
import { DeckSelect } from './components/DeckSelect';
import { SetupPhase } from './components/SetupPhase';
import { BattleField } from './components/BattleField';
import './App.css';

const App: React.FC = () => {
  const {
    state, startGame, selectActive, finishSetup,
    doPlaceBench, doAttachEnergy, doPlayTrainer, doPlayTrainerWithPicks, doSearchDeckToHand, doRecoverFromDiscard, doRecoverToDeck, doDiscardThenSearch, doBossOrder, doReturnToHand, doChooseNewActive, doCrossSwitcher,
    doEvolve, doTMEvolve, doTMDevolve, doUseAbility, doAbilityAttachEnergy, doSwapPrize, doAttack, doAttackWithSwitch, doRetreat, doEndTurn, resetGame, doMulligan,
  } = useGame();

  if (!state) {
    return <DeckSelect onStart={startGame} />;
  }

  if (state.phase === 'setup') {
    return (
      <SetupPhase
        state={state}
        onSelectActive={selectActive}
        onFinishSetup={finishSetup}
        onMulligan={doMulligan}
      />
    );
  }

  return (
    <BattleField
      state={state}
      onAttack={doAttack}
      onPlaceBench={doPlaceBench}
      onAttachEnergy={doAttachEnergy}
      onPlayTrainer={doPlayTrainer}
      onPlayTrainerWithPicks={doPlayTrainerWithPicks}
      onSearchDeckToHand={doSearchDeckToHand}
      onRecoverFromDiscard={doRecoverFromDiscard}
      onRecoverToDeck={doRecoverToDeck}
      onDiscardThenSearch={doDiscardThenSearch}
      onBossOrder={doBossOrder}
      onReturnToHand={doReturnToHand}
      onChooseNewActive={doChooseNewActive}
      onCrossSwitcher={doCrossSwitcher}
      onEvolve={doEvolve}
      onAttackWithSwitch={doAttackWithSwitch}
      onTMEvolve={doTMEvolve}
      onTMDevolve={doTMDevolve}
      onUseAbility={doUseAbility}
      onAbilityAttachEnergy={doAbilityAttachEnergy}
      onSwapPrize={doSwapPrize}
      onRetreat={doRetreat}
      onEndTurn={doEndTurn}
      onReset={resetGame}
    />
  );
};

export default App;
