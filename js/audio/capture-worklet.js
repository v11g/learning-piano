/** Chuyển nguyên âm thanh từ micro sang Worker, mỗi lần 512 mẫu, kèm số thứ tự mẫu. */
class Capture extends AudioWorkletProcessor {
  constructor() {
    super();
    this.port.onmessage = ({ data }) => {
      if (data.port) this.out = data.port;
      if (data.stop) this.stopped = true;
    };
    this.block = new Float32Array(512);
    this.fill = 0;
  }
  process([input]) {
    const channel = input[0];
    if (channel && this.out) {
      if (this.fill === 0) this.start = currentFrame;
      this.block.set(channel, this.fill);
      this.fill += channel.length;
      if (this.fill >= this.block.length) {
        this.out.postMessage({ frame: this.start, samples: this.block }, [this.block.buffer]);
        this.block = new Float32Array(512);
        this.fill = 0;
      }
    }
    return !this.stopped;
  }
}
registerProcessor("capture", Capture);
