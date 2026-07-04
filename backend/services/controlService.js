const controlState = {
  autoBalance: true,
  socketPhase: 'PHASE X',
  transformerOff: false,
  updatedAt: new Date().toISOString(),
};

const supportedPhases = new Set(['PHASE X', 'PHASE Y']);

// Replace this function with the ESP32/Arduino, GPIO, MQTT, or serial command
// used by the physical relay controller. Keeping hardware I/O here prevents
// HTTP and validation logic from becoming coupled to one controller.
const applyToHardware = async () => true;

export const getControlState = () => ({ ...controlState });

export const updateControlState = async (command) => {
  const nextState = { ...controlState };

  if (typeof command.autoBalance === 'boolean') {
    nextState.autoBalance = command.autoBalance;
    if (command.autoBalance) {
      // Phase X currently has the lower measured load (178 W vs 310 W).
      nextState.socketPhase = 'PHASE X';
    }
  }

  if (command.socketPhase !== undefined) {
    if (!supportedPhases.has(command.socketPhase)) {
      const error = new Error('socketPhase must be PHASE X or PHASE Y');
      error.statusCode = 400;
      throw error;
    }
    nextState.socketPhase = command.socketPhase;
    nextState.autoBalance = false;
  }

  if (typeof command.transformerOff === 'boolean') {
    nextState.transformerOff = command.transformerOff;
  }

  await applyToHardware(nextState);
  Object.assign(controlState, nextState, { updatedAt: new Date().toISOString() });
  return getControlState();
};
