export type SampleStatus = 'pending' | 'sent' | 'posted' | 'ghost'

export interface SampleRecord {
  id: string
  creatorId: string
  creatorUsername: string
  creatorNickname: string
  scoreAtSend: number
  sentDate: string
  status: SampleStatus
  productName: string
  /** Cost in USD */
  sampleCost: number
  notes: string
  /** User-entered after interaction, 0-100; feeds back into future scoring */
  responseSpeedScore?: number
}
