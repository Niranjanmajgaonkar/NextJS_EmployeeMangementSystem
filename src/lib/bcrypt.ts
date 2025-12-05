import bcrypt from 'bcryptjs';
export const hash = (p: string) => bcrypt.hashSync(p, 10);
export const compare = (p: string, h: string) => bcrypt.compareSync(p, h);
