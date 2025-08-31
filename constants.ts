
import { Unit, UnitCategory } from './types';

export const UNITS: Unit[] = [
    // Unidades Arbitrarias
    { name: 'Palmo', category: UnitCategory.Arbitrary },
    { name: 'Pie', category: UnitCategory.Arbitrary },
    { name: 'Paso', category: UnitCategory.Arbitrary },
    { name: 'Braza', category: UnitCategory.Arbitrary },
    { name: 'Vara', category: UnitCategory.Arbitrary },
    { name: 'Codo', category: UnitCategory.Arbitrary },
    { name: 'Pulgada', category: UnitCategory.Arbitrary },
    { name: 'Cuarta', category: UnitCategory.Arbitrary },
    // Unidades Convencionales (SI)
    { name: 'Metro', category: UnitCategory.Conventional },
    { name: 'Kilogramo', category: UnitCategory.Conventional },
    { name: 'Segundo', category: UnitCategory.Conventional },
    { name: 'Kelvin', category: UnitCategory.Conventional },
    { name: 'Mol', category: UnitCategory.Conventional },
    { name: 'Amperio', category: UnitCategory.Conventional },
    { name: 'Candela', category: UnitCategory.Conventional },
    { name: 'Litro', category: UnitCategory.Conventional },
];

export const GAME_DURATION_S = 60;
export const POINTS_CORRECT = 10;
export const POINTS_INCORRECT = -5;
export const POINTS_MISSED = -2;
