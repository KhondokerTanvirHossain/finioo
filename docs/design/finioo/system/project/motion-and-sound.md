# Motion and sound

Motion explains cause and effect: what changed, and in which direction. It never decorates.

## Curves
- **Spring** (damping 0.72): digits, popovers, segmented thumbs. In CSS:
  `linear(0, 0.0417, 0.1428, 0.2738, 0.4138, 0.5487, 0.6699, 0.7729, 0.8562, 0.9206, 0.9679, 1.0006, 1.0214, 1.033, 1.0379, 1.038, 1.0352, 1.0306, 1.0253, 1.02, 1.015, 1.0107, 1.0071, 1.0043, 1.0021, 1.0006, 0.9995, 0.9989, 0.9986, 0.9985, 0.9986, 0.9987, 0.9989, 0.9991, 0.9993, 0.9995, 1)`.
  Where `linear()` is not supported, fall back to `ease-spring`.
- **Soft spring** (damping 0.88): sheets, panels, surfaces. In CSS:
  `linear(0, 0.051, 0.1661, 0.3048, 0.4435, 0.5692, 0.6765, 0.7639, 0.8325, 0.8848, 0.9235, 0.9513, 0.9707, 0.9838, 0.9923, 0.9976, 1.0007, 1.0022, 1.0029, 1.0029, 1.0027, 1.0023, 1.0019, 1.0015, 1.0012, 1.0009, 1.0006, 1.0004, 1)`.
  Where `linear()` is not supported, fall back to `ease-spring-soft`.
- **Count and draw:**
  - Use `ease-count` for count-ups and growing bars.
  - Use `ease-draw` for lines drawing along their path.

## Choreography
| Moment | Motion |
|---|---|
| A screen opens | Figures count up from 0 over `duration-count`: right-most digit first, 70ms stagger, statement rows staggered top to bottom. Lines draw over `duration-draw`. DSCR and cost bars grow. Gauges fill. |
| A value changes (Undo, Apply, an edit) | Digits roll with the spring over `duration-spring`: up for increases, down for decreases. If interrupted, the roll continues from where it is. Words cross-fade over `duration-fade`. |
| A change applies | The change card enters with the spring, and the glasses go to **done**. |
| Undo | Values roll back. The card's rows fade to 0.5 with a line-through, and the button becomes **Redo**. |
| A control is pressed | Scale 0.96 over `duration-press`. |
| The ⌘K bar opens | Fades in and scales from 0.98 with the spring over 250ms, on a `scrim`. |
| Theme switch | Colours cross-fade over `duration-theme`. |

Under **`prefers-reduced-motion: reduce`**, show final values immediately. Nothing counts, draws, rolls, hops or pulses. Colour changes may still fade over `duration-fade`.

## The glasses (in-app mascot)
The two rings, with pupils and the Ember bridge, follow what is happening. They show one state at a time:

| State | When | Motion |
|---|---|---|
| **idle** | Nothing is happening | A blink about every 4.4s |
| **glance** | Finioo is talking about a number | The pupils shift toward the panel |
| **thinking** | Calculating or researching | The pupils squint (scale Y to 0.42) and drift slowly |
| **listening** | ⌥ is held, or the mic is pressed | Ember rings pulse outward, 1.6s, staggered |
| **alert** | A check fails, or runway or DSCR crosses its line | The pupils widen to 1.45× with one small hop |
| **done** | A change has applied | The eyes become smiles, with two small hops |

## Sound
Sound is optional, subtle and **off by default**, and switched on in Settings. When it is on:
- **Send:** a soft, short tick.
- **Change applied:** a gentle two-note confirmation. An Undo plays it in reverse.
- **Listening starts and stops:** a low, soft click.
- **Alert:** nothing louder than the change sound. Alerts are visual first.

Never play sound on page load, and never loop it. All sounds are synthesized, under 300ms, and at a low gain.
