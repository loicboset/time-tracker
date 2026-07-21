/// <reference lib="webworker" />

export type TimerWorkerMessage = {
  type: 'tick';
};

const workerScope = self as DedicatedWorkerGlobalScope;

const sendTick = () => {
  const message: TimerWorkerMessage = {
    type: 'tick',
  };

  workerScope.postMessage(message);
};

workerScope.setInterval(sendTick, 1000);
