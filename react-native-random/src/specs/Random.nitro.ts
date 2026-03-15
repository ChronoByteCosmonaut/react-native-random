import { type AnyMap, type HybridObject } from 'react-native-nitro-modules'

export interface Random extends HybridObject<{
  ios: 'c++'
  android: 'c++'
}> {
  // Random primitives
  randomInt(min: number, max: number): number
  randomFloat(min: number, max: number): number
  randomBool(): boolean

  // Shuffle arrays
  shuffleNumbers(array: number[]): number[]
  shuffleStrings(array: string[]): string[]
  shuffleObjects(array: Array<AnyMap>): Array<AnyMap>

  // Pick random element
  pickNumber(array: number[]): number
  pickString(array: string[]): string
  pickObject(array: Array<AnyMap>): AnyMap
}

/**
 * High-performance Video processing via FFmpeg (C++)
 */
export interface Video extends HybridObject<{
  ios: 'c++'
  android: 'c++'
}> {
  /**
   * Mutes a video by stripping the audio track.
   * Uses FFmpeg 'copy' codec for near-instant processing.
   * @param inputPath The source file path (e.g. file://...)
   * @param outputPath The destination file path
   * @returns true if successful
   */
  muteVideo(inputPath: string, outputPath: string): boolean
}
