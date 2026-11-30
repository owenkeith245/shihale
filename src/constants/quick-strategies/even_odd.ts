import { localize } from '@deriv-com/translations';
import { TDescriptionItem } from '../../pages/bot-builder/quick-strategy/types';

export const EVEN_ODD = (): TDescriptionItem[] => [
    {
        type: 'subtitle',
        content: [localize('Exploring the Even/Odd bot')],
        expanded: true,
        no_collapsible: false,
    },
    {
        type: 'text',
        content: [
            localize(
                'The Even/Odd bot trades Digits contracts on Continuous (volatility) indices. Each trade predicts whether the last digit of the exit tick will be even (0, 2, 4, 6, 8) or odd (1, 3, 5, 7, 9).'
            ),
        ],
    },
    {
        type: 'text',
        content: [
            localize(
                'Stakes follow the Martingale method: after a loss the stake is multiplied by the size you choose, and after a win it returns to the initial stake.'
            ),
        ],
    },
    {
        type: 'subtitle',
        content: [localize('Key parameters')],
    },
    {
        type: 'text',
        content: [localize('<strong>Purchase condition:</strong> Choose Even or Odd for every trade.')],
    },
    {
        type: 'text',
        content: [
            localize(
                '<strong>Initial stake:</strong> The starting trade amount. The stake returns to this amount after a win or when it exceeds the maximum stake.'
            ),
        ],
    },
    {
        type: 'text',
        content: [
            localize(
                '<strong>Size:</strong> The multiplier applied to your stake after a losing trade. The value must be greater than 1.'
            ),
        ],
    },
    {
        type: 'text',
        content: [
            localize(
                '<strong>Profit threshold / Loss threshold:</strong> The bot stops trading once your total profit or total loss reaches these amounts.'
            ),
        ],
    },
    {
        type: 'subtitle',
        content: [localize('Risk warning')],
    },
    {
        type: 'text',
        content: [
            localize(
                'Every digit outcome is random, so no setting can guarantee profit. Martingale stakes grow quickly during a losing streak, so always set a maximum stake and a loss threshold you can afford.'
            ),
        ],
    },
];
