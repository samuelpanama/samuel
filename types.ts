
export enum UnitCategory {
    Arbitrary = 'ARBITRARY',
    Conventional = 'CONVENTIONAL',
}

export interface Unit {
    name: string;
    category: UnitCategory;
}

export enum GameState {
    StartScreen,
    Playing,
    GameOver,
}
