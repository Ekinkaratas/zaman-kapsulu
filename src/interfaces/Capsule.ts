export type CapsuleMood = 'umutlu' | 'nostaljik' | 'kararli' | 'merakli' | 'huzurlu';

export type CapsuleStatus = 'muhurlu' | 'hazir' | 'acildi';

export interface Capsule {
  id: string;
  title: string;
  message: string;
  recipient: string;
  mood: CapsuleMood;
  tags: string[];
  createdAt: string;
  openAt: string;
  openedAt?: string | null;
}

export type CapsuleFormData = Pick<
  Capsule,
  'title' | 'message' | 'recipient' | 'mood' | 'tags' | 'openAt'
>;
