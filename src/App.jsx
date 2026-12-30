import { useEffect, useRef, useState } from 'react';
import './App.css';

const workoutData = {
  Beginner: {
    'Day 1': {
      label: 'Chest + triceps',
      exercises: [
        {
          title: 'Alternate dumbbell bench press',
          setsReps: '2 × 12',
          description:
            "Keep feet planted and back comfortably supported; don't over-arch.",
          gitUrl: '/assets/exercises/0289.gif',
        },
        {
          title: 'Incline dumbbell press',
          setsReps: '2 × 10',
          description:
            'Use a low incline and light weights; stop if the back arches or hurts.',
          gitUrl: '/assets/exercises/0314.gif',
        },
        {
          title: 'Dumbbell chest fly',
          setsReps: '2 × 12',
          description: 'Use a small comfortable range and light weights.',
          gitUrl: '/assets/exercises/0308.gif',
        },
        {
          title: 'Tate press (triceps)',
          setsReps: '2 × 10',
          description:
            'Use a supported bench and very light weights; replace only if cleared and comfortable.',
          gitUrl: '/assets/exercises/0436.gif',
        },
        {
          title: 'Cable or band triceps pressdown',
          setsReps: '2 × 12',
          description:
            'Keep elbows tucked and extend smoothly with light resistance.',
          gitUrl: '/assets/exercises/0241.gif',
        },
      ],
    },
    'Day 2': {
      label: 'Legs + glutes',
      exercises: [
        {
          title: 'Leg extension',
          setsReps: '2 × 12',
          description: 'Keep the movement controlled; use a comfortable range.',
          gitUrl: '/assets/exercises/0585.gif',
        },
        {
          title: 'Seated / machine leg curl',
          setsReps: '2 × 12',
          description: 'Keep hips supported and avoid jerking.',
          gitUrl: '/assets/exercises/0599.gif',
        },
        {
          title: 'Glute bridge',
          setsReps: '2 × 10',
          description:
            'Only if a clinician/physio has cleared it and it is pain-free.',
          gitUrl: '/assets/exercises/3013.gif',
        },
        {
          title: 'Hip abduction machine',
          setsReps: '2 × 12',
          description: 'Keep torso supported; use light resistance.',
          gitUrl: '/assets/exercises/0597.gif',
        },
        {
          title: 'Seated calf raise',
          setsReps: '2 × 15',
          description: 'Move slowly without bouncing.',
          gitUrl: '/assets/exercises/0594.gif',
        },
      ],
    },
    'Day 3': {
      label: 'Back + biceps + shoulders',
      exercises: [
        {
          title: 'Lat pulldown',
          setsReps: '2 × 12',
          description:
            'Stay upright; pull to upper chest without leaning back.',
          gitUrl: '/assets/exercises/0007.gif',
        },
        {
          title: 'Seated cable row',
          setsReps: '2 × 12',
          description:
            "Choose a supported row if available; don't round or rock the trunk.",
          gitUrl: '/assets/exercises/0861.gif',
        },
        {
          title: 'Seated shoulder press (back supported)',
          setsReps: '2 × 10',
          description:
            "Use back support and light weight; don't arch the lower back.",
          gitUrl: '/assets/exercises/0765.gif',
        },
        {
          title: 'Dumbbell lateral raise',
          setsReps: '2 × 12',
          description: 'Light weights; seated if that feels more stable.',
          gitUrl: '/assets/exercises/0334.gif',
        },
        {
          title: 'Dumbbell biceps curl',
          setsReps: '2 × 12',
          description:
            'The available animation is a barbell curl; same elbow-bending pattern. Keep torso still.',
          gitUrl: '/assets/exercises/0294.gif',
        },
      ],
    },
    'Day 4': {
      label: 'Full body + gentle core',
      exercises: [
        {
          title: 'Wall push-up',
          setsReps: '2 × 12',
          description:
            'Keep body in a straight line; stop if back discomfort appears.',
          gitUrl: '/assets/exercises/0659.gif',
        },
        {
          title: 'Supported sit-to-stand',
          setsReps: '2 × 10',
          description:
            'Use a chair/bench for support; only if cleared and pain-free.',
          gitUrl: '/assets/exercises/0750.gif',
        },
        {
          title: 'Lat pulldown',
          setsReps: '2 × 12',
          description: 'Use light resistance and controlled movement.',
          gitUrl: '/assets/exercises/0007.gif',
        },
        {
          title: 'Leg extension',
          setsReps: '2 × 12',
          description: 'Use a comfortable range.',
          gitUrl: '/assets/exercises/0585.gif',
        },
        {
          title: 'Dead bug (gentle core option)',
          setsReps: '2 × 6 each side',
          description:
            'Only if cleared and pain-free; keep the back comfortable, do not force it.',
          gitUrl: '/assets/exercises/0276.gif',
        },
      ],
    },
  },

  Intermediate: {
    'Day 1': {
      label: 'Chest + back + triceps',
      exercises: [
        {
          title: 'Flat dumbbell or barbell bench press',
          setsReps: '3 × 10',
          description:
            'Build pressing strength with controlled eccentric lowering and steady shoulder blades.',
          gitUrl: '/assets/exercises/0025.gif',
        },
        {
          title: 'Incline dumbbell press',
          setsReps: '3 × 10',
          description:
            'Target upper chest and front delts with a moderate bench angle.',
          gitUrl: '/assets/exercises/0314.gif',
        },
        {
          title: 'Chest-supported dumbbell row',
          setsReps: '3 × 10',
          description:
            'Train mid-back thickness while keeping lower-back stress low.',
          gitUrl: '/assets/exercises/0327.gif',
        },
        {
          title: 'Cable chest fly or pec deck',
          setsReps: '3 × 12',
          description:
            'Keep a soft elbow bend and focus on a controlled squeeze.',
          gitUrl: '/assets/exercises/1262.gif',
        },
        {
          title: 'Cable or dumbbell triceps pushdown / extension',
          setsReps: '3 × 12',
          description:
            'Lock elbows in place and extend smoothly without swinging.',
          gitUrl: '/assets/exercises/0241.gif',
        },
      ],
    },
    'Day 2': {
      label: 'Legs + glutes',
      exercises: [
        {
          title: 'Goblet squat or hack squat',
          setsReps: '3 × 10',
          description:
            'Maintain upright torso and full foot contact through a controlled depth.',
          gitUrl: '/assets/exercises/1760.gif',
        },
        {
          title: 'Romanian deadlift (dumbbell or light barbell)',
          setsReps: '3 × 10',
          description:
            'Hinge at the hips with a neutral spine to load hamstrings and glutes.',
          gitUrl: '/assets/exercises/0085.gif',
        },
        {
          title: 'Seated / machine leg curl',
          setsReps: '3 × 12',
          description: 'Pause briefly at peak contraction and lower slowly.',
          gitUrl: '/assets/exercises/0599.gif',
        },
        {
          title: 'Glute bridge or hip thrust',
          setsReps: '3 × 12',
          description:
            'Drive through heels and avoid over-arching the lower back at lockout.',
          gitUrl: '/assets/exercises/1409.gif',
        },
        {
          title: 'Seated calf raise',
          setsReps: '3 × 15',
          description:
            'Include a brief pause at the bottom stretch without bouncing.',
          gitUrl: '/assets/exercises/0594.gif',
        },
      ],
    },
    'Day 3': {
      label: 'Back + shoulders + biceps',
      exercises: [
        {
          title: 'Lat pulldown',
          setsReps: '3 × 10',
          description:
            'Pull elbows down toward the ribs while keeping chest tall.',
          gitUrl: '/assets/exercises/0007.gif',
        },
        {
          title: 'Seated cable row',
          setsReps: '3 × 10',
          description:
            'Squeeze shoulder blades together without rounding or jerking.',
          gitUrl: '/assets/exercises/0861.gif',
        },
        {
          title: 'Seated dumbbell shoulder press',
          setsReps: '3 × 10',
          description:
            'Keep ribs stacked over pelvis and press along a natural arc.',
          gitUrl: '/assets/exercises/0405.gif',
        },
        {
          title: 'Dumbbell lateral raise',
          setsReps: '3 × 12–15',
          description:
            'Lead with the elbows and use controlled, moderate weights.',
          gitUrl: '/assets/exercises/0334.gif',
        },
        {
          title: 'Dumbbell / cable biceps curl',
          setsReps: '3 × 12',
          description:
            'Keep upper arms pinned to your sides through every rep.',
          gitUrl: '/assets/exercises/0294.gif',
        },
      ],
    },
    'Day 4': {
      label: 'Full body + core',
      exercises: [
        {
          title: 'Push-up (incline or standard)',
          setsReps: '3 × 10–12',
          description: 'Maintain a rigid plank line from head to heels.',
          gitUrl: '/assets/exercises/0493.gif',
        },
        {
          title: 'Split squat or reverse lunge (supported)',
          setsReps: '3 × 8 each leg',
          description:
            'Step back under control for balance and quad/glute work.',
          gitUrl: '/assets/exercises/2368.gif',
        },
        {
          title: 'Single-arm dumbbell row',
          setsReps: '3 × 10 each side',
          description:
            'Brace on a bench to protect the lower back and pull smoothly.',
          gitUrl: '/assets/exercises/0292.gif',
        },
        {
          title: 'Leg extension',
          setsReps: '3 × 12',
          description: 'Smooth tempo with full control on the lowering phase.',
          gitUrl: '/assets/exercises/0585.gif',
        },
        {
          title: 'Dead bug or bird-dog',
          setsReps: '3 × 8 each side',
          description:
            'Build anti-extension core control without holding your breath.',
          gitUrl: '/assets/exercises/0276.gif',
        },
      ],
    },
  },

  Experience: {
    'Day 1': {
      label: 'Chest + triceps',
      exercises: [
        {
          title: 'Barbell bench press',
          setsReps: '4 × 6–8',
          description:
            'Use leg drive, tight upper-back setup, and controlled descent.',
          gitUrl: '/assets/exercises/0025.gif',
        },
        {
          title: 'Incline dumbbell or barbell press',
          setsReps: '3–4 × 8–10',
          description:
            'Prioritize upper-pectoral tension with 1–2 reps in reserve.',
          gitUrl: '/assets/exercises/0047.gif',
        },
        {
          title: 'Weighted dips or close-grip bench press',
          setsReps: '3 × 8–10',
          description:
            'Keep shoulders packed and stop short of joint discomfort.',
          gitUrl: '/assets/exercises/0751.gif',
        },
        {
          title: 'Cable fly or machine chest press',
          setsReps: '3 × 12–15',
          description:
            'Maintain constant tension through the mid-range without shrugging.',
          gitUrl: '/assets/exercises/2144.gif',
        },
        {
          title: 'Overhead cable triceps extension',
          setsReps: '3 × 12',
          description:
            'Emphasize the long head of the triceps with steady elbow position.',
          gitUrl: '/assets/exercises/0194.gif',
        },
      ],
    },
    'Day 2': {
      label: 'Legs + glutes',
      exercises: [
        {
          title: 'Barbell back squat or front squat',
          setsReps: '4 × 6–8',
          description:
            'Brace hard before descending and drive evenly out of the hole.',
          gitUrl: '/assets/exercises/0042.gif',
        },
        {
          title: 'Romanian deadlift or trap-bar deadlift',
          setsReps: '3–4 × 6–8',
          description:
            'Maintain lats engaged and neutral lumbar alignment throughout.',
          gitUrl: '/assets/exercises/0811.gif',
        },
        {
          title: 'Bulgarian split squat',
          setsReps: '3 × 8 each leg',
          description:
            'Control depth and knee tracking for unilateral leg strength.',
          gitUrl: '/assets/exercises/2368.gif',
        },
        {
          title: 'Barbell or machine hip thrust',
          setsReps: '3 × 10',
          description:
            'Finish with glute lockout rather than lumbar hyperextension.',
          gitUrl: '/assets/exercises/3562.gif',
        },
        {
          title: 'Standing or seated calf raise',
          setsReps: '4 × 12–15',
          description: 'Full stretch and 1-second squeeze at the top.',
          gitUrl: '/assets/exercises/0594.gif',
        },
      ],
    },
    'Day 3': {
      label: 'Back + shoulders + biceps',
      exercises: [
        {
          title: 'Weighted pull-ups or wide-grip lat pulldown',
          setsReps: '4 × 6–10',
          description:
            'Initiate with scapular depression and pull cleanly to the chest.',
          gitUrl: '/assets/exercises/1325.gif',
        },
        {
          title: 'Chest-supported row or Pendlay row',
          setsReps: '3–4 × 8',
          description:
            'Build upper-back density while managing fatigue safely.',
          gitUrl: '/assets/exercises/3017.gif',
        },
        {
          title: 'Standing or seated overhead press',
          setsReps: '3 × 6–8',
          description: 'Brace core tightly and press head through at lockout.',
          gitUrl: '/assets/exercises/0091.gif',
        },
        {
          title: 'Cable lateral raise + rear delt fly',
          setsReps: '3 × 12–15',
          description: 'Constant tension across side and rear deltoids.',
          gitUrl: '/assets/exercises/0215.gif',
        },
        {
          title: 'Incline dumbbell curl or hammer curl',
          setsReps: '3 × 10–12',
          description:
            'Avoid momentum; focus on full stretch and peak squeeze.',
          gitUrl: '/assets/exercises/0320.gif',
        },
      ],
    },
    'Day 4': {
      label: 'Full body + core',
      exercises: [
        {
          title: 'Weighted push-ups or feet-elevated push-ups',
          setsReps: '3 × 10–15',
          description: 'Keep pelvis tucked and tempo deliberate.',
          gitUrl: '/assets/exercises/1310.gif',
        },
        {
          title: 'Walking lunges or sled/leg press',
          setsReps: '3 × 10–12',
          description:
            'Accumulate lower-body volume without excessive axial fatigue.',
          gitUrl: '/assets/exercises/0739.gif',
        },
        {
          title: 'Single-arm cable or machine row',
          setsReps: '3 × 10 each side',
          description: 'Allow natural rotation only within controlled range.',
          gitUrl: '/assets/exercises/0189.gif',
        },
        {
          title: 'Leg extension (drop/back-off optional)',
          setsReps: '3 × 12–15',
          description: 'Controlled reps to finish quad volume.',
          gitUrl: '/assets/exercises/0585.gif',
        },
        {
          title: 'Ab wheel rollout or hanging leg raise',
          setsReps: '3 × 8–12',
          description:
            'Maintain posterior pelvic tilt so the lower back stays protected.',
          gitUrl: '/assets/exercises/0472.gif',
        },
      ],
    },
  },
};

export default function App() {
  const [level, setLevel] = useState('Beginner');
  const [day, setDay] = useState('Day 1');
  const [activeIndex, setActiveIndex] = useState(0);
  const [theme, setTheme] = useState(
    () => localStorage.getItem('gym-theme') || 'dark',
  );

  const trackRef = useRef(null);
  const pointerRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });
  const scrollRafRef = useRef(null);
  const targetIndexRef = useRef(null);
  const scrollTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('gym-theme', theme);
  }, [theme]);

  const dayPlan = workoutData[level]?.[day];
  const exercises = dayPlan?.exercises ?? [];
  const count = exercises.length;

  useEffect(() => {
    const track = trackRef.current;
    if (track) {
      track.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [level, day]);

  const goToIndex = (targetIndex, behavior = 'smooth') => {
    const track = trackRef.current;
    if (!track || count === 0) return;

    const clamped = Math.max(0, Math.min(count - 1, targetIndex));
    const targetCard = track.children[clamped];
    if (!targetCard) return;

    if (behavior === 'smooth') {
      targetIndexRef.current = clamped;
      clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = setTimeout(() => {
        targetIndexRef.current = null;
      }, 450);
    } else {
      targetIndexRef.current = null;
    }

    track.scrollTo({
      left: targetCard.offsetLeft - track.offsetLeft,
      behavior,
    });
    setActiveIndex(clamped);
  };

  const step = (delta) => {
    if (count <= 1) return;
    goToIndex(activeIndex + delta, 'smooth');
  };

  const handleScroll = () => {
    if (scrollRafRef.current) return;
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const track = trackRef.current;
      if (!track || count <= 1) return;

      const firstCard = track.children[0];
      if (!firstCard) return;
      const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 16;
      const stepWidth = firstCard.offsetWidth + gap;
      if (!stepWidth) return;

      const clamped = Math.max(0, Math.min(count - 1, Math.round(track.scrollLeft / stepWidth)));
      if (targetIndexRef.current !== null) {
        if (clamped === targetIndexRef.current) {
          targetIndexRef.current = null;
          clearTimeout(scrollTimerRef.current);
        }
        return;
      }

      setActiveIndex((prev) => (prev !== clamped ? clamped : prev));
    });
  };

  const handlePointerDown = (e) => {
    if (e.pointerType !== "mouse") return;
    const track = trackRef.current;
    if (!track || count <= 1) return;

    pointerRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: track.scrollLeft,
      moved: false,
    };
    track.classList.add('dragging');
  };

  const handlePointerMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const track = trackRef.current;
    const p = pointerRef.current;
    if (!track || !p.active) return;

    const dx = e.clientX - p.startX;
    if (Math.abs(dx) > 4) p.moved = true;
    track.scrollLeft = p.startScrollLeft - dx;
  };

  const finishPointerDrag = (e) => {
    if (e && e.pointerType && e.pointerType !== "mouse") return;
    const track = trackRef.current;
    const p = pointerRef.current;
    if (!track || !p.active) return;

    p.active = false;
    track.classList.remove('dragging');

    const firstCard = track.children[0];
    if (!firstCard) return;
    const gap =
      parseFloat(
        getComputedStyle(track).columnGap || getComputedStyle(track).gap,
      ) || 16;
    const stepWidth = firstCard.offsetWidth + gap;
    if (!stepWidth) return;

    const snapped = Math.max(
      0,
      Math.min(count - 1, Math.round(track.scrollLeft / stepWidth)),
    );
    goToIndex(snapped, 'smooth');
  };

  return (
    <div className='workout-container'>
      <div className='workout-header'>
        <span className='eyebrow'>YOUR FITNESS JOURNEY</span>
        <h1>Workout Plan</h1>
        <img
          className='header-bg-gif'
          src='/gym-bg.gif'
          alt=''
          aria-hidden='true'
        />
      </div>

      {/* Fitness Level Tabs */}
      <div className='level-tabs'>
        {Object.keys(workoutData).map((item) => (
          <button
            key={item}
            type='button'
            className={level === item ? 'active' : ''}
            onClick={() => {
              setLevel(item);
              setDay('Day 1');
              setActiveIndex(0);
            }}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Workout Day Tabs */}
      <div className='day-tabs'>
        {Object.keys(workoutData[level]).map((item) => (
          <button
            key={item}
            type='button'
            className={day === item ? 'active' : ''}
            onClick={() => {
              setDay(item);
              setActiveIndex(0);
            }}
          >
            {item}
          </button>
        ))}
      </div>

      <div className='exercise-heading'>
        <div className='exercise-heading-row'>
          <span className='eyebrow'>{level.toUpperCase()} PLAN</span>
          <span className='exercise-count'>{count} Exercises</span>
        </div>

        <div className='exercise-heading-row'>
          <h4>
            {day}: {dayPlan?.label}
          </h4>
          <div className='carousel-controls'>
            <button
              type='button'
              className='carousel-btn'
              onClick={() => step(-1)}
              disabled={count <= 1 || activeIndex <= 0}
              aria-label='Previous exercise'
            >
              ‹
            </button>
            <span className='carousel-counter'>
              {count ? `${activeIndex + 1} / ${count}` : '0 / 0'}
            </span>
            <button
              type='button'
              className='carousel-btn'
              onClick={() => step(1)}
              disabled={count <= 1 || activeIndex >= count - 1}
              aria-label='Next exercise'
            >
              ›
            </button>
          </div>
        </div>
      </div>

      {/* Left-to-Right Exercise Carousel */}
      <div
        className='exercise-carousel'
        role='region'
        aria-roledescription='carousel'
        aria-label={`${level} ${day} exercises`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1);
          if (e.key === 'ArrowRight') step(1);
        }}
      >
        <div
          className='exercise-carousel-track'
          ref={trackRef}
          onScroll={handleScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointerDrag}
          onPointerCancel={finishPointerDrag}
          onPointerLeave={() => {
            if (pointerRef.current.active) finishPointerDrag();
          }}
        >
          {exercises.map((exercise, idx) => (
            <article
              className='exercise-card'
              key={`${level}-${day}-${idx}-${exercise.title}`}
            >
              <div className='exercise-image'>
                {exercise.gitUrl ? (
                  <img
                    src={exercise.gitUrl}
                    alt={exercise.title}
                    loading='lazy'
                    draggable={false}
                  />
                ) : null}
                <span className='exercise-number'>
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <div className='exercise-content'>
                <h3>{exercise.title}</h3>
                {exercise.setsReps && (
                  <span className='sets-reps'>{exercise.setsReps}</span>
                )}
                <p>{exercise.description}</p>
              </div>
            </article>
          ))}
        </div>

        {count > 1 && (
          <div className='carousel-dots' aria-label='Exercise slides'>
            {exercises.map((exercise, idx) => (
              <button
                key={exercise.title}
                type='button'
                className={`carousel-dot ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => goToIndex(idx)}
                aria-label={`Go to ${exercise.title}`}
                aria-current={idx === activeIndex ? 'true' : 'false'}
              />
            ))}
          </div>
        )}
      </div>

      <div className='theme-switch-bar'>
        <button
          type='button'
          role='switch'
          aria-checked={theme === 'dark'}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          className={`theme-toggle ${theme}`}
          onClick={() =>
            setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
          }
        >
          <span className='theme-option' aria-hidden='true'>
            ☀
          </span>
          <span className='theme-option' aria-hidden='true'>
            🌙
          </span>
          <span className='theme-thumb' aria-hidden='true' />
        </button>
      </div>
    </div>
  );
}
