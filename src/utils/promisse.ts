interface PMinDelayOptions {
  delayRejection?: boolean;
}

export const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export const pMinDelay = async <T>(
  promise: Promise<T>,
  ms: number = 0,
  opts?: PMinDelayOptions
): Promise<T> => {
  const options: PMinDelayOptions = {
    delayRejection: true,
    ...opts,
  };

  let promiseRes: T | undefined;
  let promiseErr: any;

  const start = Date.now();

  try {
    promiseRes = await promise;
  } catch (error) {
    promiseErr = error;
  }

  const end = Date.now();
  const elapsedTime = end - start;
  const { delayRejection } = options;

  if (elapsedTime < ms) {
    if (promiseRes !== undefined || (promiseErr && delayRejection)) {
      await delay(ms - elapsedTime);
    }
  }

  if (promiseErr) {
    throw promiseErr;
  }

  return promiseRes as T;
};