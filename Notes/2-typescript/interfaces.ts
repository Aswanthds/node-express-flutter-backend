// interfaces.ts
interface User { id: string; name: string; age?: number; }

function printUser(u: User) {
  console.log(`${u.id}: ${u.name} (${u.age ?? 'n/a'})`);
}

printUser({ id: '1', name: 'Aswanth' });