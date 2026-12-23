import type {Child} from 'malevic';
import {m} from 'malevic';

interface ToggleProps {
    checked: boolean;
    class?: string;
    labelOn: Child;
    labelOff: Child;
    onChange: (checked: boolean) => void;
}

export default function Toggle(props: ToggleProps) {
    const {checked, onChange} = props;

    const cls = [
        'toggle',
        checked ? 'toggle--checked' : null,
        props.class,
    ];

    const clsOn = {
        'toggle__btn': true,
        'toggle__on': true,
        'toggle__btn--active': checked,
    };

    const clsOff = {
        'toggle__btn': true,
        'toggle__off': true,
        'toggle__btn--active': !checked,
    };

    return (
        <span class={cls}>
            <button
                class={clsOn} aria-label="Toggle on"
                onclick={onChange ? () => !checked && onChange(true) : undefined}
            >
                {props.labelOn}
            </button>
            <button
                class={clsOff} aria-label="Toggle off"
                onclick={onChange ? () => checked && onChange(false) : undefined}
            >
                {props.labelOff}
            </button>
        </span>
    );
}
