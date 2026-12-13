// English exercise texts by id, translated from the German catalog.
// Fields left out stay German. Ids, numbers and flags come from the German entry.
import type { ExerciseT } from '#shared/schema.ts';

export type ExerciseEn = Pick<
	ExerciseT,
	'name' | 'idea' | 'short' | 'equipment' | 'focus' | 'steps' | 'feel' | 'mistakes' | 'stop'
>;

export const EXERCISES_EN: Record<string, ExerciseEn> = {
	'glute-bridge': {
		name: 'Glute bridge',
		idea: 'Lie on your back and push your hips up like a bridge. Wakes up the glutes.',
		short: 'Lift the hips while lying on your back. Wakes up the glutes, stretches the hip flexors.',
		equipment: '',
		focus: ["Squeeze the glutes hard at the top, don't arch your back.", 'Push through the heels.'],
		steps: [
			"Lie on your back, feet hip-width apart, heels about a hand's width in front of the glutes.",
			'Ribs down, lower back flat.',
			'Push through the heels and lift the hips until knees, hips and shoulders form a line.',
			'Squeeze the glutes for 2 s at the top, lower slowly.'
		],
		feel: 'Glutes, not the lower back.',
		mistakes: [
			{ wrong: 'Lower back overarched.', fix: 'Ribs down, only as high as the glutes do the work.' }
		],
		stop: ''
	},
	'knee-pushup': {
		name: 'Knee push-up',
		idea: 'A push-up on your knees: body like a plank from knee to head, chest to just above the floor. Builds chest and arms.',
		short:
			'The way into the push-up. Clean line from knee to head, full range. Becomes a full push-up over time.',
		equipment: 'Dumbbells or push-up handles',
		focus: [
			'Knees, hips and head stay in one straight line.',
			'Elbows about 45° from the body, not out to the side.',
			'Chest almost on the floor at the bottom, shoulder blades wide at the top.'
		],
		steps: [
			'Put two dumbbells or handles on the floor shoulder-width apart, palms facing each other. This keeps the wrist straight.',
			'Get on your knees, feet lifted, hips forward until knees, hips and shoulders form a line.',
			'Tense the glutes slightly, ribs down.',
			'Lower in 2 s until the chest is just above the handles, elbows angled back.',
			'Press up powerfully and push the floor away a little more at the top.'
		],
		feel: 'Chest, front shoulder, triceps.',
		mistakes: [
			{ wrong: 'Hips sag or the butt sticks up.', fix: 'Glutes tight and pelvis pushed slightly forward.' },
			{ wrong: 'Only half the range.', fix: 'Better 6 deep reps than 12 half ones. Depth builds the chest.' },
			{ wrong: 'Head drops forward.', fix: 'Look at the floor slightly in front of the hands, neck long.' }
		],
		stop: 'Sharp pain in the wrist or elbow. Then put your hands up on a bench.'
	},
	'incline-pushup': {
		name: 'Incline push-up',
		idea: 'A push-up with your hands on a bench. The higher the hands, the easier.',
		short: 'Hands raised on a bench or bar. The higher, the easier. Ideal for Backyard rounds.',
		equipment: 'Bench or Smith machine bar',
		focus: ['Body a plank from heel to head.', 'Chest to the edge, not the chin.'],
		steps: [
			'Hands shoulder-width on the edge of the bench or on a bar in the Smith machine.',
			'Walk your feet back until the body is a straight line.',
			'Glutes and abs tight, lower until the chest almost touches the edge.',
			'Press up, shoulder blades wide at the top.'
		],
		feel: 'Chest, triceps.',
		mistakes: [{ wrong: 'Hips sag.', fix: 'Squeeze the glutes as if holding a coin.' }],
		stop: 'Sharp pain in the wrist: use a bar instead of the bench, then the hand stays straight.'
	},
	pushup: {
		name: 'Push-up',
		idea: 'The classic push-up on handles: plank from heel to head, chest down, press up.',
		short: 'The full push-up on handles. The goal for the Backyard rounds.',
		equipment: 'Dumbbells or push-up handles',
		focus: ['Plank from heel to head.', 'Elbows 45°, chest to just above the handles.'],
		steps: [
			'Handles shoulder-width, palms facing each other.',
			'Feet hip-width behind you, glutes and abs tight.',
			'Lower in 2 s, elbows angled back.',
			'Press up, shoulder blades wide at the top.'
		],
		feel: 'Chest, front shoulder, triceps, abs.',
		mistakes: [
			{ wrong: 'Hips sag.', fix: 'Glutes and abs tight, body a plank.' },
			{ wrong: 'Elbows flared 90° to the side.', fix: 'Elbows about 45°, angled back.' }
		],
		stop: ''
	},
	'db-bench': {
		name: 'Dumbbell bench press',
		idea: 'Lie on the bench and press two dumbbells up from your chest. The strength exercise for the chest.',
		short: 'The strength exercise for the chest. A neutral grip spares wrist and elbow.',
		equipment: 'Dumbbells, flat bench',
		focus: [
			'Shoulder blades together and down, the whole time.',
			'Palms facing each other, knuckles to the ceiling.',
			'2 s down, powerful up.'
		],
		steps: [
			'Sit on the bench with the dumbbells on your thighs, lie back and bring them up with your knees.',
			'Pull the shoulder blades together and down, a small arch in the upper back, glutes stay on the bench.',
			'Dumbbells above the chest, palms facing each other.',
			'Lower in 2 s until the dumbbells are next to the chest, elbows 45° from the body.',
			"Press up powerfully, don't clap them together at the top."
		],
		feel: 'Chest, front shoulder, triceps. Not in the elbow joint.',
		mistakes: [
			{ wrong: 'Shoulders roll forward at the top.', fix: 'Shoulder blades stay set at the top too.' },
			{ wrong: 'Wrist bends back.', fix: 'Dumbbell over the forearm, knuckles to the ceiling.' }
		],
		stop: 'Pulling or sharp pain on the inside of the elbow.'
	},
	'db-incline-press': {
		name: 'Dumbbell incline press',
		idea: 'Like the bench press, but on an inclined bench. Hits the upper chest.',
		short: 'Upper chest and shoulder. Low incline, neutral grip.',
		equipment: 'Dumbbells, incline bench 30°',
		focus: ['Bench at about 30°, not steeper.', 'Shoulder blades set, dumbbells to the upper chest.'],
		steps: [
			'Set the incline bench to 30°, bring the dumbbells up with your knees.',
			'Shoulder blades together and down, feet firm.',
			'Lower until next to the upper chest, elbows 45°.',
			'Press up, bring them slightly together at the top.'
		],
		feel: 'Upper chest, front shoulder.',
		mistakes: [
			{ wrong: 'Bench too steep.', fix: 'About 30°, otherwise mostly the shoulder works.' },
			{ wrong: 'Shoulders roll forward.', fix: 'Shoulder blades stay set, at the top too.' }
		],
		stop: ''
	},
	'landmine-press': {
		name: 'Landmine press',
		idea: 'One end of a barbell sits in a corner, you press the other end up and forward like a spear. Shoulder strength that is kind to the joint.',
		short: 'Press up at an angle. Easier on the shoulder than overhead pressing.',
		equipment: 'Barbell in a corner or landmine holder',
		focus: ['Ribs down, no arched back.', 'Push the shoulder blade far forward at the end.'],
		steps: [
			'Barbell end in your hand at shoulder height, half-kneeling or standing shoulder-width.',
			'Abs tight, glutes tight.',
			'Press forward and up until the arm is straight.',
			'Back to the shoulder under control.'
		],
		feel: 'Front shoulder, upper chest, triceps.',
		mistakes: [
			{ wrong: 'Arching the back while pressing.', fix: 'Glutes and abs tight, ribs down.' },
			{ wrong: 'Arm drifts out to the side.', fix: 'Press straight forward and up in front of the shoulder.' }
		],
		stop: ''
	},
	'pike-pushup': {
		name: 'Pike push-up',
		idea: 'Hips up like an upside-down V, then lower your head in front of your hands towards the floor. Shoulder strength without equipment.',
		short: 'Hips up, head towards the floor. Shoulder strength without equipment.',
		equipment: '',
		focus: ['Hips high like an upside-down V.', 'Head in front of the hands, not between them.'],
		steps: [
			'Get into push-up position, hands shoulder-width, ideally on handles or fists.',
			'Walk your feet towards your hands until the hips are high and the body forms an upside-down V.',
			'Bend the elbows and lower your head in front of your hands towards the floor, elbows angled back.',
			'Just before the floor, press back up powerfully until the arms are straight.'
		],
		feel: 'Shoulders, triceps.',
		mistakes: [
			{
				wrong: 'Hips drop and it turns into a normal push-up.',
				fix: 'Hips stay high, feet closer to the hands.'
			},
			{
				wrong: 'Lowering the head between the hands.',
				fix: 'The head lands in front of the hands, forming a triangle.'
			}
		],
		stop: ''
	},
	'cable-fly': {
		name: 'Cable fly',
		idea: 'Stand between two cables and bring your arms together in front of your chest as if hugging a tree. Chest in the stretch.',
		short: 'Chest in the stretch. Light weight, big movement.',
		equipment: 'Cable machine, two handles',
		focus: [
			'Elbows slightly bent and locked, the movement comes from the shoulder.',
			'Stretch at the back, squeeze at the front.'
		],
		steps: [
			'Set both cables to shoulder height, attach single handles.',
			'Grab the handles, step forward into the middle, one foot slightly in front of the other.',
			'Open the arms to the side, elbows slightly bent and fixed at that angle. Palms face forward.',
			'Bring the hands together in a big arc in front of the chest as if hugging a tree. Hold 1 s and squeeze the chest hard.',
			'Go back in 2–3 s until you feel a stretch in the chest, no further.'
		],
		feel: 'Chest, especially in the stretch.',
		mistakes: [
			{
				wrong: 'Arms bend and straighten like a press.',
				fix: 'The elbow angle stays the same the whole time, the movement only comes from the shoulder.'
			},
			{
				wrong: 'Going too far back into the stretch.',
				fix: 'Only as far as the front of the shoulder stays calm.'
			}
		],
		stop: ''
	},
	'assisted-pullup': {
		name: 'Assisted pull-up machine',
		idea: 'A pull-up where the machine under your knees helps. Chin over the handles, build a strong back.',
		short: 'Pull-up with a counterweight. More weight means more help. Goal: less every week.',
		equipment: 'Assisted pull-up machine',
		focus: [
			'First pull the shoulders down, then the elbows to the hips.',
			'Neutral grip, palms facing each other.',
			'Get long at the bottom without letting go of the shoulders.'
		],
		steps: [
			'Set the counterweight so 10 clean reps are possible.',
			'Hold the neutral grip, knees on the pad.',
			"At the bottom: arms long, but don't let the shoulders hang.",
			'Pull the shoulders down, then the elbows towards the hips until the chin is over the handles.',
			'Lower under control in 2 s.'
		],
		feel: 'Wide back under the armpits, biceps.',
		mistakes: [
			{ wrong: 'Shoulders creep to the ears.', fix: 'First shoulders away from the ears, then pull.' },
			{ wrong: 'Dropping at the bottom.', fix: 'Lower slowly, that builds the most strength.' }
		],
		stop: 'Pulling on the inside of the elbow or in the fingers.'
	},
	'pullup-negative': {
		name: 'Negative pull-up',
		idea: 'Start at the top of the bar and lower yourself very slowly. The bridge to a free pull-up.',
		short: 'Lower slowly from the top. The bridge to a free pull-up.',
		equipment: 'Pull-up bar, box',
		focus: ['Lower for 5 s, evenly.'],
		steps: [
			'Put a box under the pull-up bar.',
			'Grab the bar neutral or shoulder-width and jump to the top position using the box, chin over the bar.',
			'Keep the shoulders down, abs active.',
			'Lower evenly for 5 seconds until the arms are long.',
			'Step back onto the box and start again.'
		],
		feel: 'Wide back, biceps.',
		mistakes: [{ wrong: 'Letting go at the top and dropping.', fix: 'Lower evenly, rather fewer reps.' }],
		stop: ''
	},
	'lat-pulldown': {
		name: 'Lat pulldown',
		idea: 'Seated, pull a bar from above down to your chest, like a seated pull-up. For a wide back.',
		short: 'Like a seated pull-up. Easy to dose.',
		equipment: 'Lat pulldown, neutral grip',
		focus: [
			'Shoulders down, then elbows to the hips.',
			'Handle to the upper chest, torso only slightly back.'
		],
		steps: [
			'Thighs under the pad, grab the neutral handle.',
			'Pull the shoulders down.',
			'Pull the handle to the upper chest, elbows to the hips.',
			'Back up slowly, get long at the top.'
		],
		feel: 'Wide back.',
		mistakes: [
			{
				wrong: 'Leaning far back to pull.',
				fix: 'Only lean back slightly, the back pulls, not your body weight.'
			},
			{ wrong: 'Pulling the bar behind the head.', fix: 'Always in front of the head to the upper chest.' }
		],
		stop: ''
	},
	'chest-supported-row': {
		name: 'Chest-supported row',
		idea: 'Lie face down on an incline bench and row two dumbbells to your hips. Strong back, the lower back gets a break.',
		short:
			'Chest on the incline bench, row the dumbbells to the hips. Strong back, the lower back gets a break.',
		equipment: 'Dumbbells, incline bench',
		focus: ['First shoulder blades together, then elbows back and up.', 'Squeeze hard for 1 s at the top.'],
		steps: [
			'Incline bench at 30–45°, lie face down, chest at the top edge.',
			'Dumbbells hang straight down, palms facing each other.',
			'Pull the shoulder blades together, then the elbows towards the hips.',
			'Hold 1 s at the top, lower slowly.'
		],
		feel: 'Between the shoulder blades, wide back.',
		mistakes: [{ wrong: 'Shoulders to the ears.', fix: 'Drive the elbows towards your pockets.' }],
		stop: ''
	},
	'cable-row': {
		name: 'Seated cable row',
		idea: 'Sit tall and pull a handle to your belly, like rowing. For the mid back and an upright posture.',
		short: 'Seated row. Stay upright, the back does the work.',
		equipment: 'Cable or rowing machine, neutral grip',
		focus: ['The torso stays still, only the arms and shoulder blades move.'],
		steps: [
			'Sit on the bench, feet against the plates, knees slightly bent.',
			'Grab the neutral handle, torso upright, arms long, shoulders stay down.',
			'First pull the shoulder blades together, then pull the handle to the navel. Elbows brush close to the body.',
			'Hold 1 s at the end, chest stays open.',
			'Go back in 2 s until the arms are long and the shoulder blades glide apart. The torso stays upright.'
		],
		feel: 'Mid back.',
		mistakes: [
			{ wrong: 'Rocking the torso back and forth.', fix: 'Torso stays still, less weight.' },
			{ wrong: 'Shoulders creep to the ears.', fix: 'Pull the elbows towards your pockets.' }
		],
		stop: ''
	},
	'face-pull': {
		name: 'Face pull',
		idea: 'Pull a rope to your face and spread your hands as if showing off your muscles. For healthy shoulders.',
		short: 'Rope to the face, elbows high. For healthy shoulders and an upright posture.',
		equipment: 'Cable, rope',
		focus: ['Pull the hands apart, ending next to the ears.', 'Light weight, hold for 1 s.'],
		steps: [
			'Cable at forehead height, grab the rope, thumbs pointing back.',
			'Step back, arms straight.',
			'Pull the rope towards your eyes while pulling the hands apart.',
			'At the end elbows at shoulder height, hands next to the ears. Hold 1 s.'
		],
		feel: 'Rear shoulder, between the shoulder blades.',
		mistakes: [{ wrong: 'Leaning the torso back.', fix: 'Less weight, torso stays still.' }],
		stop: ''
	},
	'towel-row': {
		name: 'Table row',
		idea: 'Lie under a sturdy table and pull your chest to the edge. Rowing without equipment.',
		short: 'Pull up while lying under a sturdy table. Back training without equipment.',
		equipment: '',
		focus: ['Body straight like a plank, chest to the table edge.'],
		steps: [
			'Lie under a very sturdy table, grab the edge.',
			'Heels on the floor, body straight.',
			'Pull your chest to the edge, shoulder blades together.',
			'Lower slowly.'
		],
		feel: 'Back between the shoulder blades, biceps.',
		mistakes: [
			{ wrong: 'Hips sag.', fix: 'Glutes tight, body straight like a plank.' },
			{ wrong: 'The table wobbles.', fix: 'Only on a very sturdy table, otherwise use band exercises.' }
		],
		stop: ''
	},
	'band-pull-apart': {
		name: 'Band pull-apart',
		idea: 'Pull a band apart in front of your chest until it touches your chest. Rear shoulder, doable anywhere.',
		short: 'Pull a band apart in front of the chest. Rear shoulder, doable anywhere.',
		equipment: 'Resistance band',
		focus: ['Arms straight, band to the chest.'],
		steps: [
			'Stand tall, hold the resistance band shoulder-width with both hands.',
			'Hold the arms straight at shoulder height in front of you.',
			'Pull the band apart until it touches your chest. The shoulder blades come together.',
			'Return forward slowly and under control.'
		],
		feel: 'Rear shoulder, between the shoulder blades.',
		mistakes: [{ wrong: 'Shoulders shrug up.', fix: 'Keep the shoulders down, only the arms open.' }],
		stop: ''
	},
	'hammer-curl': {
		name: 'Hammer curl',
		idea: 'Curl the dumbbells up with thumbs pointing up, like holding a hammer. Biceps, gentle on the elbows.',
		short: 'Biceps curl with thumbs up. The neutral grip spares elbow and wrist.',
		equipment: 'Dumbbells',
		focus: [
			'Elbows stay at your sides, only the forearm moves.',
			'Down in 3 s, fully straight at the bottom.'
		],
		steps: [
			'Stand tall, dumbbells at your sides, thumbs pointing forward.',
			'Elbows at your sides, shoulders set.',
			'Curl the dumbbells up until the thumbs almost touch the shoulders.',
			'Lower in 3 s until the arm is straight.'
		],
		feel: 'Biceps and outer forearm. Not in the elbow joint.',
		mistakes: [
			{ wrong: 'Swinging with the torso.', fix: 'Go lighter, abs active, torso still.' },
			{ wrong: 'Elbows drift forward.', fix: 'Elbows stay next to the ribs.' }
		],
		stop: 'Pulling or sharp pain on the inside of the elbow.'
	},
	'band-curl': {
		name: 'Band curl',
		idea: 'Stand on a band and curl the ends to your shoulders. Biceps at home.',
		short: 'Biceps curl with the band under your feet. Gentle on the tendons.',
		equipment: 'Resistance band',
		focus: ['Elbows at your sides, slowly back down.'],
		steps: [
			'Stand with both feet in the middle of the band.',
			'Grab the ends, thumbs pointing forward, arms hanging straight.',
			'Elbows at your sides, then curl the hands up towards the shoulders.',
			'Lower for 3 seconds until the arms are straight.'
		],
		feel: 'Biceps, forearm.',
		mistakes: [{ wrong: 'Swinging with the torso.', fix: 'Torso still, abs active.' }],
		stop: ''
	},
	'rope-pushdown': {
		name: 'Rope pushdown',
		idea: 'Push a rope on the cable down from your chest and pull it apart at the bottom. For the back of the upper arm.',
		short: 'Push the rope down and pull it apart. Triceps without pressure on the wrists.',
		equipment: 'Cable, rope',
		focus: ['Elbows glued to your sides.', 'Pull the hands apart at the bottom.'],
		steps: [
			'Cable at the top, grab the rope, thumbs up.',
			'Elbows at your sides, torso slightly forward.',
			'Push the rope down, pull the ends apart at the bottom.',
			'Slowly back up until the forearms are horizontal.'
		],
		feel: 'Back of the upper arm.',
		mistakes: [{ wrong: 'The shoulders help push.', fix: 'Lighter, only the forearm moves.' }],
		stop: 'Pain at the back of the elbow.'
	},
	'goblet-squat': {
		name: 'Goblet squat',
		idea: 'Hold a dumbbell in front of your chest like a goblet and sit deep into a squat. Legs and core.',
		short: 'Weight in front of the chest, sit deep and upright. Legs and core, gentle on the joints.',
		equipment: 'Dumbbell or kettlebell',
		focus: [
			'Knees point towards the toes, push them out.',
			'Heels stay on the floor.',
			'Chest stays up, elbows inside the knees.'
		],
		steps: [
			'Hold the dumbbell upright in front of your chest, hands under the top end.',
			'Feet shoulder-width, toes slightly out.',
			'Breathe in, brace, hips back and down, knees out.',
			'Go deep until the elbows touch the inside of the knees.',
			'Press up through the whole foot, squeeze the glutes at the top.'
		],
		feel: 'Front thighs, glutes, abs.',
		mistakes: [
			{ wrong: 'Knees cave in.', fix: 'Push the knees out with your elbows.' },
			{ wrong: 'Heels lift.', fix: 'Feet a bit wider or small plates under the heels.' }
		],
		stop: ''
	},
	'box-squat': {
		name: 'Box squat',
		idea: 'Sit down as if there were a chair behind you: your butt taps the box, then straight back up.',
		short: 'Squat until your butt taps the box. Teaches depth and technique, perfect for rounds.',
		equipment: 'Box or bench',
		focus: ["Only tap with your butt, don't sit down.", 'Arms forward as a counterweight.'],
		steps: [
			'Stand with your back to a box or bench, feet shoulder-width.',
			'Arms straight forward, hips back and down.',
			'Tap the box with your butt.',
			'Press up through the whole foot.'
		],
		feel: 'Thighs, glutes.',
		mistakes: [
			{ wrong: 'Plopping down onto the box.', fix: 'Sink under control and only tap with your butt.' },
			{ wrong: 'Knees cave in.', fix: 'Actively push the knees out over the toes.' }
		],
		stop: ''
	},
	'db-rdl': {
		name: 'Romanian deadlift',
		idea: 'Push your butt back as if closing a door with it, the dumbbells slide down your legs. Hamstrings and glutes.',
		short: 'Push the hips back, back straight. Hamstrings and glutes, with a stretch built in.',
		equipment: 'Dumbbells',
		focus: [
			'Push your butt back towards the wall, knees only slightly bent.',
			'The dumbbells brush the legs.',
			'Back stays straight, eyes angled down.'
		],
		steps: [
			'Stand tall, dumbbells in front of the thighs, feet hip-width.',
			'Bend the knees slightly and keep them there.',
			'Push the hips back, let the dumbbells slide down close to the legs.',
			'Until you feel a clear stretch in the back of the thighs, usually just below the knee.',
			'Drive the hips forward, squeeze the glutes at the top.'
		],
		feel: 'Back of the thighs, glutes.',
		mistakes: [
			{ wrong: 'Back rounds.', fix: 'Only go as low as the back stays straight.' },
			{ wrong: 'Squatting instead of hinging.', fix: 'Knees stay almost still, only the hips move.' }
		],
		stop: ''
	},
	'sl-rdl': {
		name: 'Single-leg deadlift',
		idea: 'Stand on one leg and tip forward like a seesaw, the free leg goes back. Balance and glutes.',
		short: 'Tip forward on one leg. Balance, glutes, hamstrings.',
		equipment: '',
		focus: ["Pelvis stays level, don't open up."],
		steps: [
			'Stand on one leg, knee slightly bent, the other leg loosely next to it.',
			'Push the hips back and tip the torso forward. The free leg goes back straight, torso and leg stay in one line.',
			'Until the torso is about horizontal or you feel a clear stretch in the back of the thigh.',
			'Come back up through the glute of the standing leg. Switch sides after all reps.'
		],
		feel: 'Glute and hamstring of the standing leg.',
		mistakes: [{ wrong: 'Pelvis rotates open.', fix: 'Both hip bones point to the floor.' }],
		stop: ''
	},
	'hip-thrust': {
		name: 'Hip thrust',
		idea: 'Shoulders on the bench, weight on your hips, push the hips up like a bridge. The strongest glute exercise.',
		short: 'Shoulders on the bench, push the hips up. The strongest glute exercise.',
		equipment: 'Bench, barbell with pad or machine',
		focus: ['Chin to chest, ribs down.', 'Glutes tight for 1 s at the top, no arched back.'],
		steps: [
			'Shoulder blades on the edge of the bench, weight on the hips, feet hip-width.',
			'Chin to chest, ribs down.',
			'Push the hips up through the heels until the torso is horizontal.',
			'Hold at the top, lower slowly.'
		],
		feel: 'Glutes.',
		mistakes: [
			{ wrong: 'Arching the back at the top.', fix: 'Chin to chest, ribs down, only the glutes lift.' },
			{ wrong: 'Feet too far away.', fix: 'Shins should be vertical at the top.' }
		],
		stop: ''
	},
	'reverse-lunge': {
		name: 'Reverse lunge',
		idea: 'Take a big step back and sink deep until the back knee almost touches the floor. Legs and balance.',
		short: 'Step back, sink deep. Easier on the knees than forward lunges, legs and balance.',
		equipment: 'Dumbbells optional',
		focus: ['Front knee over the foot, torso upright.', 'Back knee almost taps the floor.'],
		steps: [
			'Stand tall, dumbbells at your sides or no weight.',
			'Big step back, bend both knees.',
			'Back knee just above the floor.',
			'Come back up through the front heel.'
		],
		feel: 'Front thighs, glutes.',
		mistakes: [
			{ wrong: 'Front knee pushes far past the toes.', fix: 'Make the step back a bit bigger.' },
			{ wrong: 'Torso tips forward.', fix: 'Chest up, eyes forward.' }
		],
		stop: ''
	},
	'step-up': {
		name: 'Step-up',
		idea: 'Step onto a box like a high stair, only the top leg pushes. Legs for the rounds.',
		short: 'Step onto the box, push only with the top leg. Good for rounds.',
		equipment: 'Box or bench, just below knee height',
		focus: ["The top leg does the work, don't bounce off the bottom one."],
		steps: [
			'Stand in front of a box or bench, just below knee height.',
			'Put one foot fully on the box, knee over the foot.',
			'Torso slightly forward, weight on the top leg.',
			"Press up through the heel of the top leg until you stand straight. The bottom leg doesn't help.",
			'Step down slowly and under control, the same leg stays up. Switch after all reps.'
		],
		feel: 'Thighs, glutes.',
		mistakes: [
			{
				wrong: 'Bouncing off the bottom leg.',
				fix: 'Bottom leg only lightly on the toes, the top leg does the work.'
			},
			{ wrong: 'Knee caves in.', fix: 'Knee points over the middle toe.' }
		],
		stop: ''
	},
	'kb-deadlift': {
		name: 'Kettlebell deadlift',
		idea: 'Pick up a kettlebell between your feet like a heavy bag, with a straight back. Teaches the hip hinge.',
		short: 'Lift a kettlebell from between your feet. Teaches the hip hinge for swings.',
		equipment: 'Kettlebell',
		focus: ['Butt back, back straight, then push the floor away.'],
		steps: [
			'Kettlebell between your feet, feet a bit wider than hip-width.',
			'Hips back, knees slightly bent, grab the handle.',
			'Shoulders down, abs tight.',
			'Stand up, squeeze the glutes at the top. Set it down under control.'
		],
		feel: 'Glutes, hamstrings.',
		mistakes: [
			{ wrong: 'Back rounds.', fix: 'Chest out, shoulders down, only then stand up.' },
			{
				wrong: 'Kettlebell too far in front of the feet.',
				fix: 'Kettlebell between the feet, under your centre.'
			}
		],
		stop: ''
	},
	'kb-swing': {
		name: 'Kettlebell swing',
		idea: 'Swing the kettlebell back between your legs and shoot it forward with a hip thrust. Heart rate and glutes.',
		short: 'Explosive hip extension. Heart rate up, glutes and hamstrings work.',
		equipment: 'Kettlebell',
		focus: [
			'The arms are just ropes, the power comes from the hips.',
			"Glutes tight at the top, don't lean back."
		],
		steps: [
			'Kettlebell 30 cm in front of you, feet a bit wider than hip-width.',
			'Hips back, grab it, swing it back between your legs.',
			'Drive the hips forward explosively, squeeze the glutes, the kettlebell floats up to chest height.',
			'Let it fall and load straight back into the hips.'
		],
		feel: 'Glutes, hamstrings, heart rate.',
		mistakes: [
			{ wrong: 'Squatting instead of hinging.', fix: 'Butt back, knees only slightly bent.' },
			{ wrong: 'Lifting with the arms.', fix: 'Arms loose, only the hips drive.' }
		],
		stop: ''
	},
	'squat-bw': {
		name: 'Bodyweight squat',
		idea: 'Deep squat without weight, arms forward. For home and the rounds.',
		short: 'Deep squat with body weight. For home and rounds.',
		equipment: '',
		focus: ['Heels down, knees out, as deep as you can do it cleanly.'],
		steps: [
			'Feet shoulder-width, toes slightly out.',
			'Arms straight forward as a counterweight.',
			'Hips back and down, knees out over the toes.',
			'As deep as the heels stay down and the back stays straight.',
			'Press up through the whole foot, squeeze the glutes at the top.'
		],
		feel: 'Thighs, glutes.',
		mistakes: [
			{ wrong: 'Knees cave in.', fix: 'Actively push the knees out.' },
			{ wrong: 'Heels lift.', fix: 'Weight on the whole foot.' }
		],
		stop: ''
	},
	'dead-bug': {
		name: 'Dead bug',
		idea: 'On your back like a bug, arms and legs in the air, then extend opposite arm and leg. Core tension without an arched back.',
		short: 'On your back, slowly extend arm and opposite leg. Core tension without an arched back.',
		equipment: '',
		focus: ['Lower back stays on the floor, the whole time.', 'Breathe out long while extending.'],
		steps: [
			'On your back, arms to the ceiling, knees at 90° above the hips.',
			'Press the lower back into the floor.',
			'Extend the right arm back and the left leg forward while breathing out.',
			'Come back, switch sides.'
		],
		feel: 'Deep abs.',
		mistakes: [
			{
				wrong: 'Lower back lifts off the floor.',
				fix: 'Make the movement smaller: extend the leg higher until the back stays down.'
			},
			{ wrong: 'Fast and rushed.', fix: 'Slowly, 3 s to extend, long exhale.' }
		],
		stop: ''
	},
	pallof: {
		name: 'Pallof press',
		idea: 'Standing sideways to the cable, press the handle away from your chest without letting it turn you. Abs that resist rotation.',
		short: 'Sideways to the cable, press the handle out in front of the chest. The torso must not turn.',
		equipment: 'Cable',
		focus: ['Hips and shoulders stubbornly face forward.', 'Hold 2 s in front.'],
		steps: [
			'Cable at chest height, stand sideways, handle in both hands in front of the chest.',
			'Step away until there is tension.',
			'Press the handle straight forward, hold 2 s.',
			'Back to the chest. Switch sides after all reps.'
		],
		feel: 'Obliques.',
		mistakes: [
			{ wrong: 'Torso turns towards the cable.', fix: 'Less weight or stand closer to the cable.' },
			{ wrong: 'Shoulders shrug up.', fix: 'Shoulders down, the arms only press straight forward.' }
		],
		stop: ''
	},
	'side-plank': {
		name: 'Side plank',
		idea: 'Sideways on your forearm, hips up like a plank. Obliques.',
		short: 'Hold sideways on your forearm. Obliques, gentle on the wrist.',
		equipment: '',
		focus: ['Hips up, body in one line.'],
		steps: [
			'Lie on your side, elbow directly under the shoulder, forearm pointing forward.',
			'Legs straight on top of each other, or the bottom knee bent for the easier version.',
			'Lift the hips until head, hips and feet form a straight line.',
			'Hold and breathe calmly, then switch sides.'
		],
		feel: 'Obliques.',
		mistakes: [
			{ wrong: 'Hips sag.', fix: 'Actively push the hips to the ceiling or put the bottom knee down.' }
		],
		stop: ''
	},
	'wrist-iso': {
		name: 'Wrist hold',
		idea: 'Hold a dumbbell or bottle still without moving the wrist. Calms irritated tendons.',
		short: 'Hold a weight still, without movement. Calms irritated tendons at elbow and wrist.',
		equipment: 'Small dumbbell or full water bottle',
		focus: ['Nothing moves, hard but pain-free.'],
		steps: [
			'Forearm on your thigh or a table, hand hanging over the edge, back of the hand up.',
			'Hold the weight, wrist straight, 30 s.',
			'Then turn the palm up and hold the same way.',
			'Without weight: press the other hand against your fist, half effort.'
		],
		feel: 'Forearm, outside and inside.',
		mistakes: [
			{ wrong: 'Weight too heavy, the hand shakes a lot.', fix: 'Go lighter, it should be hard but calm.' },
			{ wrong: 'Wrist bends.', fix: 'The hand stays straight in line with the forearm.' }
		],
		stop: 'Pain above 3 out of 10.'
	},
	'wrist-eccentric': {
		name: 'Slow wrist lowering',
		idea: 'Lift with the other hand, lower very slowly on its own. Rebuilds the forearm tendons.',
		short: 'Lift with help, lower slowly on its own. Rebuilds the tendon.',
		equipment: 'Small dumbbell 2–4 kg',
		focus: ['Down in 4 s, up with the other hand.'],
		steps: [
			'Forearm on your thigh, hand over the knee, back of the hand up.',
			'Bring the dumbbell up with the other hand.',
			'Lower it on its own in 4 s.',
			'Then repeat with the palm up.'
		],
		feel: 'Forearm.',
		mistakes: [
			{ wrong: 'Lowering too fast.', fix: 'Count slowly to 4.' },
			{ wrong: 'Weight too heavy.', fix: 'Start with 2 kg, it must not hurt more than 3 out of 10.' }
		],
		stop: 'Pain above 3 out of 10.'
	},
	'squat-jump': {
		name: 'Jump squat',
		idea: 'Sink deep into a squat, then jump up explosively and land softly. Heart rate up, fast legs.',
		short: 'Squat with a jump. Makes the home rounds much harder.',
		equipment: '',
		focus: ['Land quietly, knees over the toes.', 'The landing flows straight into the next squat.'],
		steps: [
			'Feet shoulder-width, arms in front of the chest.',
			'Sink into a half to deep squat.',
			'Jump up explosively, the arms swing down and back.',
			'Land softly on the balls of your feet, knees absorb and go straight into the next squat.'
		],
		feel: 'Thighs, glutes, heart rate.',
		mistakes: [
			{ wrong: 'Landing loud and stiff.', fix: 'Quietly on the balls of the feet, knees soft.' },
			{ wrong: 'Knees cave in on landing.', fix: 'Actively keep the knees over the toes.' }
		],
		stop: 'Pain in the knee or ankle. Then do normal squats.'
	},
	'jefferson-curl': {
		name: 'Jefferson curl',
		idea: 'With a light dumbbell, roll down vertebra by vertebra and back up. Makes the back and hamstrings mobile and resilient.',
		short:
			'Roll down vertebra by vertebra with little weight. Stretches the hamstrings and back and makes it resilient.',
		equipment: 'Light dumbbell 4–8 kg, box',
		focus: ['Very slowly, chin first, head last on the way up.'],
		steps: [
			'Stand on a box, dumbbell in front of the thighs, legs straight.',
			'Chin to chest, then roll down vertebra by vertebra.',
			'Hang at the bottom for 2 s.',
			'Roll up from the bottom, the head comes last.'
		],
		feel: 'Back of the thighs, whole back.',
		mistakes: [
			{
				wrong: 'Hinging from the hips instead of rolling.',
				fix: 'Chin to chest first, then roll down vertebra by vertebra.'
			},
			{ wrong: 'Too heavy or too fast.', fix: 'Light weight, each rep about 10 s.' }
		],
		stop: 'Sharp pain in the back.'
	},
	'cossack-squat': {
		name: 'Cossack squat',
		idea: 'Wide stance, sink deep onto one leg while the other stays straight. Inner thighs and hips.',
		short: 'Wide stance, sink deep sideways onto one leg. Inner thighs and hips.',
		equipment: '',
		focus: ['Straight leg: toes to the ceiling.', 'Heel of the bent leg stays down.'],
		steps: [
			'Very wide stance, toes slightly out.',
			'Shift your weight onto one leg and sink deep into that knee.',
			'The other leg stays straight, toes pointing to the ceiling.',
			'The heel of the bent leg stays down, chest stays up. Arms forward as a counterweight.',
			'Move through the middle to the other side.'
		],
		feel: 'Inner thighs, groin.',
		mistakes: [
			{ wrong: 'Heel lifts.', fix: 'Only as deep as the heel stays down.' },
			{ wrong: 'Back rounds.', fix: 'Chest up, hold on to a post if needed.' }
		],
		stop: ''
	},
	'low-high-cable-fly': {
		name: 'Low-to-high cable fly',
		idea: 'Bring the handles from low down in an arc up in front of your face, as if shovelling something up. Targets the upper chest.',
		short: 'Flyes in an upward arc. The upper chest stays under tension the whole way.',
		equipment: 'Cable machine, two handles',
		focus: ['Elbows slightly bent and locked.', 'Hands finish at chin height, not higher.'],
		steps: [
			'Set both cables all the way down, grab the handles and step forward into the middle.',
			'Arms low at your sides next to the hips, palms forward, elbows slightly bent.',
			'Bring the hands forward and up in an arc in front of the chin and squeeze briefly there.',
			'Back down in 3 s until you feel a stretch in the upper chest.'
		],
		feel: 'Upper chest under the collarbone.',
		mistakes: [
			{
				wrong: 'Pulling with the arms like a curl.',
				fix: 'The elbow angle stays the same, the movement comes from the shoulder.'
			},
			{ wrong: 'Shoulders shrug up.', fix: 'Keep the shoulder blades set, hands only to chin height.' }
		],
		stop: 'Pain at the front of the shoulder.'
	},
	'feet-elevated-pushup': {
		name: 'Feet-elevated push-up',
		idea: 'A push-up with your feet on a bench. The body points down at an angle, so the upper chest works more.',
		short: 'A harder push-up for the upper chest and shoulder, without any weight.',
		equipment: 'Bench or chair, push-up handles',
		focus: ['Body a plank from heel to head.', 'Chest to just above the handles.'],
		steps: [
			'Handles shoulder-width on the floor, palms facing each other.',
			'Put your feet up on a bench or chair behind you, body straight.',
			'Lower in 2 s, elbows 45° angled back.',
			'Press up powerfully, shoulder blades wide at the top.'
		],
		feel: 'Upper chest, front shoulder, triceps.',
		mistakes: [
			{ wrong: 'Hips sag.', fix: 'Glutes and abs tight.' },
			{ wrong: 'Head goes to the floor first.', fix: 'The chest leads, the neck stays long.' }
		],
		stop: 'Sharp pain in the wrist or shoulder.'
	},
	'incline-machine-press': {
		name: 'Incline machine press',
		idea: 'Seated, press the handles up and away at an angle. The machine guides the path, so you can safely go to your limit.',
		short: 'Guided incline press for the upper chest. Ideal for hard final sets.',
		equipment: 'Incline chest press',
		focus: [
			'Set the seat so the handles are level with the upper chest.',
			'Slowly back, a short stretch at the bottom.'
		],
		steps: [
			'Adjust the seat height: handles level with the upper chest.',
			'Back firmly against the pad, shoulder blades together and down.',
			'Press the handles forward and up powerfully without locking the elbows.',
			'Back in 3 s until the chest is stretched.'
		],
		feel: 'Upper chest, front shoulder.',
		mistakes: [
			{ wrong: 'Shoulders come off the pad.', fix: 'Shoulder blades stay pressed against the pad.' },
			{ wrong: 'The weight slams back.', fix: "Lower slowly, the plates don't touch." }
		],
		stop: 'Pain at the front of the shoulder.'
	},
	'machine-chest-press': {
		name: 'Machine chest press',
		idea: 'Seated, press the handles straight forward. The most stable way to train the chest heavy and safely.',
		short: 'Guided pressing for the mid chest, spares the wrist with a neutral grip.',
		equipment: 'Chest press',
		focus: ['Handles at nipple height.', '3 s back, 1 s forward.'],
		steps: [
			'Set the seat so the handles are at nipple height.',
			'Choose the neutral grip if possible, back against the pad.',
			'Press forward until the arms are almost straight.',
			'Slowly back until the chest is clearly stretched.'
		],
		feel: 'Middle of the chest, triceps.',
		mistakes: [
			{ wrong: 'Shoulders roll forward.', fix: 'Shoulder blades together, chest stays open.' },
			{ wrong: 'Range too short.', fix: 'Back into the stretch, that is where the muscle grows most.' }
		],
		stop: 'Pulling at the elbow.'
	},
	'pec-deck': {
		name: 'Pec deck',
		idea: 'Bring your arms together in front of your chest like a hug. Isolates the chest without any pressure on the wrists.',
		short: 'Chest isolated with constant tension, good as a finisher.',
		equipment: 'Pec deck machine',
		focus: ['Squeeze hard for 1 s in front.', 'Only go back as far as the shoulder stays calm.'],
		steps: [
			'Set the seat so the handles are at shoulder height.',
			'Back against the pad, elbows slightly bent.',
			'Bring the handles together in front of the chest and hold 1 s.',
			'Back in 3 s until you feel a stretch in the chest.'
		],
		feel: 'Chest, especially the inner part.',
		mistakes: [
			{ wrong: 'Clapping together with momentum.', fix: 'Under control, hold deliberately in front.' },
			{ wrong: 'Shoulders come forward.', fix: 'Chest out, shoulder blades set.' }
		],
		stop: 'Pain at the front of the shoulder.'
	},
	'svend-press': {
		name: 'Svend press',
		idea: 'Squeeze two plates flat between your hands and push them forward in front of your chest. The chest works through the squeeze.',
		short: 'Creative chest exercise with light weight and lots of tension.',
		equipment: 'One or two weight plates',
		focus: ['Squeeze the plates hard together the whole time.', 'Slowly, 2 s out, 2 s back.'],
		steps: [
			'Hold two light plates flat between your palms at chest height.',
			'Squeeze the plates hard as if trying to crush them.',
			'Keeping that tension, straighten the arms forward.',
			'Back to the chest with tension.'
		],
		feel: 'Middle of the chest, burns quickly.',
		mistakes: [
			{ wrong: 'The squeeze fades.', fix: 'The pressure between the hands is the exercise, never let it go.' }
		],
		stop: 'Pain in the wrist.'
	},
	'chest-dips': {
		name: 'Chest dips',
		idea: 'Support yourself on parallel bars and lower with your torso leaning forward. The forward lean makes it one of the strongest exercises for the lower chest.',
		short: 'Classic for the lower chest and triceps. Only once the shoulders feel good.',
		equipment: 'Dip bars',
		focus: ['Lean the torso about 30° forward.', 'Only until the upper arm is parallel to the floor.'],
		steps: [
			'Push up on the bars, arms straight, shoulders away from the ears.',
			'Legs slightly back, lean the torso forward.',
			'Lower slowly until the upper arms are about horizontal.',
			'Press up powerfully, shoulders down at the top.'
		],
		feel: 'Lower chest, triceps.',
		mistakes: [
			{
				wrong: 'Lowering too deep.',
				fix: 'Only until the upper arm is horizontal, otherwise the shoulder suffers.'
			},
			{ wrong: 'Shoulders creep to the ears.', fix: 'Actively press them down at the bottom and top.' }
		],
		stop: 'Pain at the front of the shoulder or in the elbow.'
	},
	'assisted-dip': {
		name: 'Assisted dip machine',
		idea: 'Dips with a counterweight under your knees. Same movement as on the bars, but precisely adjustable.',
		short: 'The safe way into dips. Less assistance means more work.',
		equipment: 'Assisted dip machine',
		focus: ['Lean slightly forward for the chest.', "Pause briefly at the bottom, don't bounce."],
		steps: [
			'Choose the counterweight so 10 clean reps are possible.',
			'Knees on the pad, grab the handles, arms straight.',
			'Lower slowly until the upper arms are horizontal.',
			'Press up without snapping the elbows.'
		],
		feel: 'Lower chest, triceps.',
		mistakes: [{ wrong: 'Dropping down abruptly.', fix: '3 s down, control builds the strength.' }],
		stop: 'Pain in the shoulder or elbow.'
	},
	'high-low-cable-fly': {
		name: 'High-to-low cable fly',
		idea: 'Pull the handles from high up down in front of your belly, like two swords crossing. Hits the lower chest.',
		short: 'Flyes in a downward arc for the lower chest.',
		equipment: 'Cable machine, two handles',
		focus: ['The hands meet in front of the navel.', "Chest stays open, don't round."],
		steps: [
			'Set both cables high, grab the handles, step forward.',
			'Torso slightly forward, arms high at the sides, elbows slightly bent.',
			'Bring the hands down in an arc in front of the belly and squeeze.',
			'Back up into the stretch in 3 s.'
		],
		feel: 'Lower chest.',
		mistakes: [{ wrong: 'Folding together with a round back.', fix: 'Chest out, only the arms move.' }],
		stop: 'Pain at the front of the shoulder.'
	},
	'decline-db-press': {
		name: 'Decline dumbbell press',
		idea: 'Lie on a slightly downward bench, head lower than hips, and press the dumbbells up. Hits the lower chest and spares the shoulder.',
		short: 'Pressing on the decline bench for the lower chest.',
		equipment: 'Dumbbells, decline bench',
		focus: ['Bench only slightly declined, 15–20°.', 'Palms facing each other.'],
		steps: [
			'Set the bench to a slight decline, secure your legs under the pads.',
			'Dumbbells above the chest, palms facing each other, shoulder blades together.',
			'Lower slowly next to the lower chest.',
			'Press up powerfully.'
		],
		feel: 'Lower chest, triceps.',
		mistakes: [
			{
				wrong: 'Bench too steep.',
				fix: 'A slight decline is enough, otherwise your head feels uncomfortable.'
			}
		],
		stop: 'Dizziness or pressure in the head: sit up.'
	},
	'machine-shoulder-press': {
		name: 'Machine shoulder press',
		idea: 'Seated, press the handles overhead while the machine keeps the path stable. Strong shoulders without a balancing act.',
		short: 'Guided overhead pressing, gentler than with a barbell.',
		equipment: 'Shoulder press machine',
		focus: ['Ribs down, no arched back.', 'At the bottom to just below chin height.'],
		steps: [
			'Set the seat so the handles start at shoulder height.',
			'Back against the pad, abs tight.',
			'Press the handles up until the arms are almost straight.',
			'Back down to chin height in 2 s.'
		],
		feel: 'Front and side shoulder, triceps.',
		mistakes: [{ wrong: 'Arching the back while pressing.', fix: 'Abs tight, lower back against the pad.' }],
		stop: 'Sharp pain in the shoulder.'
	},
	'cable-front-raise': {
		name: 'Cable front raise',
		idea: 'Raise the handle with a straight arm in front of your body up to shoulder height. The cable keeps the tension even at the bottom.',
		short: 'Front shoulder isolation with an even pull.',
		equipment: 'Low cable, handle or rope',
		focus: ['Only up to shoulder height.', 'No swinging from the back.'],
		steps: [
			'Cable all the way down, stand with your back to the tower, handle between your legs.',
			'Arm almost straight, abs active.',
			'Raise the handle forward and up to shoulder height.',
			'Back in 3 s.'
		],
		feel: 'Front shoulder.',
		mistakes: [{ wrong: 'Leaning the torso back.', fix: 'Less weight, torso still.' }],
		stop: 'Pain at the front of the shoulder.'
	},
	'arnold-press': {
		name: 'Arnold press',
		idea: 'Start with the dumbbells in front of your face, palms facing you, and rotate them outward as you press up. The shoulder works from several directions.',
		short: 'Shoulder press with a twist, hits the front and side shoulder.',
		equipment: 'Dumbbells, bench with backrest',
		focus: ['Rotate evenly while pressing.', 'Light weight, clean path.'],
		steps: [
			'Sit upright on a bench with a backrest, dumbbells in front of your face, palms facing you.',
			'Rotate the hands outward as you press up.',
			'At the top the palms face forward, arms almost straight.',
			'Rotate back and lower along the same path.'
		],
		feel: 'Front and side shoulder.',
		mistakes: [{ wrong: 'Rotating only at the top.', fix: 'Rotate and press at the same time.' }],
		stop: 'Pain in the shoulder or wrist.'
	},
	'cable-lateral-raise': {
		name: 'Cable lateral raise',
		idea: 'With one arm, raise the handle out to the side up to shoulder height. Broad shoulders, and the cable already pulls at the bottom.',
		short: 'The best exercise for the side shoulder, with tension the whole way.',
		equipment: 'Low cable, single handle',
		focus: ['Lead with the elbow, not the hand.', 'Only up to shoulder height.'],
		steps: [
			'Stand sideways to the cable tower, cable all the way down, handle in the outer hand in front of your body.',
			'Hold on with the free hand, lean slightly away from the tower.',
			'Raise the arm to the side up to shoulder height, elbow slightly bent.',
			'Back in 3 s. Switch sides after all reps.'
		],
		feel: 'Side shoulder.',
		mistakes: [{ wrong: 'Shoulder creeps to the ear.', fix: 'Keep the shoulder down, less weight.' }],
		stop: 'Sharp pain in the shoulder.'
	},
	'db-lateral-raise': {
		name: 'Dumbbell lateral raise',
		idea: 'Raise your arms out to the side like wings, up to shoulder height. The classic for broad shoulders.',
		short: 'Side shoulder with light weight and many reps.',
		equipment: 'Light dumbbells',
		focus: ['The elbow leads, little finger no higher than the thumb.', 'Slowly down.'],
		steps: [
			'Stand tall, dumbbells at your sides, torso very slightly forward.',
			'Elbows slightly bent.',
			'Raise the arms to the side up to shoulder height.',
			"Back in 3 s, don't rest them fully at the bottom."
		],
		feel: 'Side shoulder.',
		mistakes: [{ wrong: 'Swinging from the knees.', fix: 'Go lighter, the body stays still.' }],
		stop: 'Sharp pain in the shoulder.'
	},
	'machine-lateral-raise': {
		name: 'Machine lateral raise',
		idea: 'Seated, push the pads up to the side with your forearms. The machine removes every way to cheat.',
		short: 'Side shoulder isolated, ideal for drop sets.',
		equipment: 'Lateral raise machine',
		focus: ['Push with the elbows, hands loose.', 'Hold 1 s at the top.'],
		steps: [
			'Set the seat so the shoulder is level with the pivot.',
			'Forearms against the pads, grip loose.',
			'Push the arms out to shoulder height and hold 1 s.',
			'Slowly back down.'
		],
		feel: 'Side shoulder.',
		mistakes: [{ wrong: 'Shoulders shrug up.', fix: 'Shoulders down, less weight.' }],
		stop: 'Sharp pain in the shoulder.'
	},
	'cable-upright-row': {
		name: 'Cable upright row',
		idea: 'Pull a rope up in front of your body, elbows leading outward, to just below chest height. Side shoulder with heavy weight.',
		short: 'Strong exercise for the side shoulder and traps, shoulder-friendly with a wide grip.',
		equipment: 'Low cable, rope',
		focus: ['Elbows higher than the hands.', 'Only up to the lower chest.'],
		steps: [
			'Cable at the bottom, grab the rope with both hands, stand tall.',
			'Hands shoulder-width on the rope.',
			'Pull the elbows up and out until the hands are level with the lower chest.',
			'Lower slowly.'
		],
		feel: 'Side shoulder, traps.',
		mistakes: [
			{
				wrong: 'Pulling too high, under the chin.',
				fix: 'The lower chest is enough, that spares the shoulder.'
			}
		],
		stop: 'Pinching at the front of the shoulder.'
	},
	'lu-raise': {
		name: 'Lu raise',
		idea: 'Raise straight arms out to the side all the way overhead, thumbs up. Extremely hard even with 2 kg.',
		short: 'Shoulder through the full range of motion, builds strength and mobility.',
		equipment: 'Very light dumbbells or plates',
		focus: ['Thumbs point up.', 'Very light weight.'],
		steps: [
			'Stand tall, very light weights at your sides, thumbs forward.',
			'Raise the straight arms out to the side.',
			'Keep going overhead until the hands almost meet.',
			'Slowly back along the same path.'
		],
		feel: 'Whole shoulder, upper back.',
		mistakes: [{ wrong: 'Too heavy.', fix: "Start with 1–2 kg, that's all it takes." }],
		stop: 'Sharp pain in the shoulder overhead.'
	},
	'reverse-pec-deck': {
		name: 'Reverse pec deck',
		idea: 'Sit the other way round on the pec deck and pull the handles back and apart. For the rear shoulder and an upright posture.',
		short: 'Rear shoulder isolated, very gentle.',
		equipment: 'Pec deck machine',
		focus: ['Arms almost straight, hands loose.', 'Hold 1 s at the back.'],
		steps: [
			'Sit with your chest to the backrest, handles at shoulder height.',
			'Hold the handles loosely, arms almost straight.',
			'Open the arms back in an arc until they are in line with the body.',
			'Hold 1 s, slowly back.'
		],
		feel: 'Rear shoulder, between the shoulder blades.',
		mistakes: [{ wrong: 'Shoulders shrug up.', fix: 'Shoulders away from the ears, less weight.' }],
		stop: 'Pain in the shoulder.'
	},
	'cable-rear-delt-fly': {
		name: 'Cable rear delt fly',
		idea: 'Grab the cables crossed over and pull the arms back and apart. A creative variation with tension the whole way.',
		short: 'Rear shoulder with crossed cables.',
		equipment: 'Cable machine, two cables at shoulder height',
		focus: ['Arms stay almost straight.', 'Only the arms move.'],
		steps: [
			'Both cables at shoulder height, no handles: grab the cable ends crossed over, right hand on the left cable.',
			'Stand in the middle, arms crossed in front of the body.',
			'Pull the arms back and out until they are straight at the sides.',
			'Slowly back to crossed.'
		],
		feel: 'Rear shoulder.',
		mistakes: [{ wrong: 'Pulling with the back.', fix: 'Lighter, the shoulder blades barely move.' }],
		stop: 'Pain in the shoulder.'
	},
	'prone-y-raise': {
		name: 'Incline Y raise',
		idea: 'Face down on an incline bench, raise your arms forward and up into a Y. Strengthens the small muscles that keep the shoulder healthy.',
		short: 'For the lower traps and rear shoulder. Very important for throwing shoulders.',
		equipment: 'Incline bench, light dumbbells',
		focus: ['Thumbs point up.', 'Pull the shoulder blades back and down.'],
		steps: [
			'Incline bench at about 30°, lie face down, chest at the edge.',
			'Light dumbbells hang down, thumbs up.',
			'Raise the straight arms forward and up into a Y.',
			'Hold 2 s, lower slowly.'
		],
		feel: 'Between and below the shoulder blades.',
		mistakes: [
			{ wrong: 'Shoulders creep to the ears.', fix: 'Actively pull the shoulder blades down, less weight.' }
		],
		stop: 'Pain in the shoulder.'
	},
	'straight-arm-pulldown': {
		name: 'Straight-arm pulldown',
		idea: 'With almost straight arms, pull a bar from above down to your thighs, as if pulling down a rope. Isolates the wide back without the biceps.',
		short: 'Lat isolation, perfect for feeling the wide back.',
		equipment: 'High cable, bar or rope',
		focus: ['Arms stay almost straight.', 'Squeeze the armpits for 1 s at the bottom.'],
		steps: [
			'Cable high, grab the bar shoulder-width, step back.',
			'Torso slightly forward, arms almost straight in front of you.',
			'Pull the bar down in an arc to your thighs.',
			'Slowly back up until the lats are stretched.'
		],
		feel: 'Wide back under the armpits.',
		mistakes: [{ wrong: 'The arms bend.', fix: 'Elbows locked, the movement comes from the shoulder.' }],
		stop: 'Pain in the elbow or shoulder.'
	},
	'single-arm-cable-row': {
		name: 'Single-arm cable row',
		idea: 'Pull a handle to your hip with one arm, with a slight twist. Each side works on its own, which evens out throwing imbalances.',
		short: 'One-sided rowing for the wide and mid back.',
		equipment: 'Cable, single handle',
		focus: ['Elbow close to the hip.', 'Let the arm get fully long in front.'],
		steps: [
			'Cable at chest height, grab the single handle, step back into a split stance.',
			'Arm long in front, the shoulder blade may follow.',
			'Pull the handle to your hip, elbow brushing the body.',
			'Slowly back, switch sides after all reps.'
		],
		feel: 'Wide back, between the shoulder blades.',
		mistakes: [{ wrong: 'The torso twists a lot.', fix: 'A slight twist yes, the trunk stays stable.' }],
		stop: 'Pain in the elbow.'
	},
	'machine-row': {
		name: 'Machine row',
		idea: 'Chest against the pad, pull the handles back. The back works alone, the lower back gets a break.',
		short: 'Chest-supported row on the machine, very heavy and safe.',
		equipment: 'Row machine with chest pad',
		focus: ['Chest stays on the pad.', 'Shoulder blades together for 1 s at the back.'],
		steps: [
			'Set the seat and pad so you reach the handles with long arms.',
			'Chest against the pad, grab the handles.',
			'Pull the elbows back, shoulder blades together.',
			'Slowly back, get fully long in front.'
		],
		feel: 'Mid back.',
		mistakes: [{ wrong: 'Chest comes off the pad.', fix: 'Less weight, the chest stays on.' }],
		stop: 'Pain in the elbow or middle finger.'
	},
	'single-arm-db-row': {
		name: 'Single-arm dumbbell row',
		idea: 'One hand and one knee on the bench, pull the dumbbell to your hip with the other hand. The classic for a thick back.',
		short: 'One-sided rowing with a big range of motion.',
		equipment: 'Dumbbell, bench',
		focus: ['Back flat like a table.', 'Dumbbell to the hip, not the chest.'],
		steps: [
			'Left hand and left knee on the bench, right foot on the floor.',
			'Back straight, the dumbbell hangs under the shoulder.',
			'Pull the dumbbell to your hip, elbow close to the body.',
			'Lower slowly, fully long at the bottom. Then switch sides.'
		],
		feel: 'Wide and mid back.',
		mistakes: [{ wrong: 'The torso rotates open.', fix: 'Shoulders stay parallel to the bench.' }],
		stop: 'Pain in the elbow.'
	},
	'db-shrug': {
		name: 'Dumbbell shrug',
		idea: 'Hold heavy dumbbells and pull your shoulders straight up to your ears. For a strong neck and upper traps.',
		short: 'Simple, heavy, effective for the upper traps.',
		equipment: 'Dumbbells',
		focus: ["Straight up, don't roll.", 'Hold 1 s at the top.'],
		steps: [
			'Stand tall, dumbbells at your sides, arms straight.',
			'Pull the shoulders straight up to the ears.',
			'Hold 1 s at the top.',
			'Lower slowly and get fully long.'
		],
		feel: 'Upper traps, side of the neck.',
		mistakes: [{ wrong: 'Rolling the shoulders.', fix: 'Only up and down.' }],
		stop: 'Pain in the neck.'
	},
	'farmers-walk': {
		name: "Farmer's walk",
		idea: 'Pick up two heavy weights and walk tall as if carrying full shopping bags. Grip, core and neck work together.',
		short: 'Carrying for grip strength, core and posture.',
		equipment: 'Heavy dumbbells or kettlebells',
		focus: ['Tall, shoulders down.', 'Short, calm steps.'],
		steps: [
			'Pick up two heavy dumbbells with a straight back.',
			'Stand tall, shoulders back and down, abs tight.',
			'Walk with short, controlled steps.',
			'At the end set them down under control, with a straight back.'
		],
		feel: 'Forearms, traps, abs.',
		mistakes: [{ wrong: 'Walking hunched forward.', fix: 'Chest out, eyes forward.' }],
		stop: 'Pain in the middle finger or elbow: go lighter or use straps.'
	},
	'wall-slides': {
		name: 'Wall slides',
		idea: 'With your back and arms against the wall, slide your arms up like a snow angel. Activates the lower traps and keeps the shoulders mobile.',
		short: 'Shoulder care without equipment.',
		equipment: 'Wall',
		focus: ['Forearms stay on the wall.', 'Ribs down, back flat.'],
		steps: [
			'Stand with your back against a wall, feet one foot-length in front of it.',
			'Arms in a W against the wall, forearms and backs of the hands touching it.',
			'Slowly slide the arms up without losing contact.',
			'Back into the W, pull the shoulder blades down.'
		],
		feel: 'Between and below the shoulder blades.',
		mistakes: [{ wrong: 'Arched back.', fix: 'Ribs down, lower back flat against the wall.' }],
		stop: 'Pain in the shoulder.'
	},
	'back-extension': {
		name: 'Back extension',
		idea: 'On the hyperextension bench, lower your torso and come back up to a straight line. Strengthens the lower back and glutes.',
		short: 'A strong lower back protects everything else.',
		equipment: 'Hyperextension bench',
		focus: ['Only up to a straight line at the top.', 'Squeeze the glutes as you come up.'],
		steps: [
			'Set the pad just below the hip bones, feet secure.',
			'Cross your arms in front of the chest.',
			'Lower the torso with a straight back.',
			"Come up to a straight line, glutes tight, don't overextend."
		],
		feel: 'Lower back, glutes.',
		mistakes: [{ wrong: 'Arching at the top.', fix: 'Only up to the line head–hip–heel.' }],
		stop: 'Sharp pain in the back.'
	},
	superman: {
		name: 'Superman hold',
		idea: 'Lie face down and lift your arms and legs slightly off the floor at the same time, like Superman flying. Strengthens the whole back.',
		short: 'Back extension without equipment.',
		equipment: 'Mat',
		focus: ['Only lift slightly, eyes to the floor.', 'Glutes tight.'],
		steps: [
			'Lie face down on the mat, arms stretched forward.',
			'Squeeze the glutes.',
			'Lift arms, chest and legs a few centimetres off the floor.',
			'Hold and breathe calmly, then lower.'
		],
		feel: 'Lower back, glutes, shoulders.',
		mistakes: [{ wrong: 'Head tipped back.', fix: 'Eyes to the floor, neck long.' }],
		stop: 'Sharp pain in the back.'
	},
	'bayesian-curl': {
		name: 'Bayesian cable curl',
		idea: 'Stand with your back to the cable and curl the handle from behind you forward and up. The biceps works from a full stretch, especially effective.',
		short: 'Biceps curl from the stretch, one of the best according to sports science.',
		equipment: 'Low cable, single handle',
		focus: ['The elbow stays behind the body.', 'Fully straight at the bottom.'],
		steps: [
			'Cable at the bottom, back to the tower, single handle in one hand, step forward.',
			'The arm hangs behind the body, palm forward.',
			'Curl the handle forward and up, the elbow stays back.',
			'Back into the stretch in 3 s. Then switch sides.'
		],
		feel: 'Biceps, especially at the bottom.',
		mistakes: [{ wrong: 'The elbow drifts forward.', fix: 'The upper arm stays behind the body.' }],
		stop: 'Pulling on the inside of the elbow.'
	},
	'incline-db-curl': {
		name: 'Incline dumbbell curl',
		idea: 'Lean back on the incline bench, arms hanging behind you, and curl the dumbbells up. Long stretch, strong stimulus.',
		short: 'Biceps from the stretch, very effective for muscle growth.',
		equipment: 'Dumbbells, incline bench',
		focus: ['Arms hang vertically.', 'Slowly down, 3 s.'],
		steps: [
			'Incline bench at about 60°, lean back, dumbbells hang vertically.',
			'Palms forward.',
			'Curl the dumbbells up, the upper arms stay vertical.',
			'Back in 3 s, fully straight at the bottom.'
		],
		feel: 'Biceps.',
		mistakes: [{ wrong: 'Shoulders come forward.', fix: 'Back and shoulders against the pad.' }],
		stop: 'Pulling on the inside of the elbow.'
	},
	'preacher-curl-machine': {
		name: 'Biceps curl machine',
		idea: 'Your upper arms rest on the pad and you only bend the forearms. No cheating possible, the biceps works entirely on its own.',
		short: 'Isolated biceps, good for drop sets.',
		equipment: 'Biceps curl machine (preacher)',
		focus: ["Don't lock out fully at the bottom.", 'Hold 1 s at the top.'],
		steps: [
			'Set the seat so the armpits rest on the pad.',
			'Grab the handles, arms almost straight.',
			'Curl the handles to the shoulders, hold 1 s.',
			'Back in 3 s, turn around just before fully straight.'
		],
		feel: 'Biceps.',
		mistakes: [
			{
				wrong: 'Snapping straight at the bottom.',
				fix: 'Under control, turning around just before straight spares the elbow.'
			}
		],
		stop: 'Pulling on the inside of the elbow.'
	},
	'overhead-cable-extension': {
		name: 'Overhead cable triceps extension',
		idea: 'With your back to the cable, extend the rope from behind your head forward and up. Hits the long head of the triceps, its largest part.',
		short: 'Triceps from the stretch, important for arm size.',
		equipment: 'Cable, rope',
		focus: ['Elbows point forward.', 'Stretch deep behind.'],
		steps: [
			'Cable at head height, grab the rope, turn around, split stance.',
			'Elbows next to the head, rope behind the head.',
			'Extend the arms forward and up.',
			'Slowly back behind the head.'
		],
		feel: 'Triceps, especially at the back and top.',
		mistakes: [{ wrong: 'Elbows flare far apart.', fix: 'Elbows stay shoulder-width.' }],
		stop: 'Pain at the back of the elbow.'
	},
	'close-grip-pushup': {
		name: 'Close-grip push-up',
		idea: 'A push-up with the hands close together, elbows brushing the body. Triceps without equipment.',
		short: 'The triceps version of the push-up.',
		equipment: 'Push-up handles or dumbbells',
		focus: ['Elbows close to the body.', 'Plank from heel to head.'],
		steps: [
			"Put the handles about a hand's width apart under the chest.",
			'Feet back, body straight.',
			'Lower, the elbows stay close to the body.',
			'Press up. Too hard? Go on your knees.'
		],
		feel: 'Triceps, chest.',
		mistakes: [{ wrong: 'Elbows flare out.', fix: 'Guide the elbows along the body.' }],
		stop: 'Pain in the wrist or elbow.'
	},
	'cable-kickback': {
		name: 'Cable triceps kickback',
		idea: 'Bent forward, extend the forearm back until the arm is straight. The triceps is fully contracted, and it burns.',
		short: 'Triceps isolated in the shortened position.',
		equipment: 'Low cable, no handle',
		focus: ['Upper arm stays parallel to the floor.', 'Hold 1 s at the back.'],
		steps: [
			'Cable at the bottom, grab the cable end, bend the torso forward.',
			'Upper arm next to the body parallel to the floor, elbow at 90°.',
			'Extend the forearm back until the arm is straight, hold 1 s.',
			'Slowly back. Switch sides.'
		],
		feel: 'Triceps.',
		mistakes: [{ wrong: 'The upper arm swings along.', fix: 'Only the forearm moves.' }],
		stop: 'Pain in the elbow.'
	},
	'dead-hang': {
		name: 'Dead hang',
		idea: 'Simply hang from a bar and let the shoulders get long. Strengthens the grip and gently stretches the shoulders.',
		short: 'Grip strength and shoulder stretch in one.',
		equipment: 'Pull-up bar',
		focus: ['Hang passively first, later shoulders slightly active.', 'Your feet may still touch the floor.'],
		steps: [
			'Grab the bar shoulder-width, from a box if needed.',
			'Slowly shift your weight into your hands.',
			'Let the shoulders relax, body long.',
			'Breathe calmly, step down under control.'
		],
		feel: 'Forearms, fingers, shoulders.',
		mistakes: [{ wrong: 'Swinging while hanging.', fix: 'Hang still, feet close to the floor for safety.' }],
		stop: 'Pain in the middle finger or wrist.'
	},
	'reverse-curl': {
		name: 'Reverse curl',
		idea: 'Like a biceps curl, but with the backs of the hands facing up. Strengthens the outside of the forearm and protects the elbow.',
		short: 'Forearm extensors and elbow flexors, important for elbow problems.',
		equipment: 'Dumbbells or EZ bar',
		focus: ['Wrist straight.', 'Light weight.'],
		steps: [
			'Hold the dumbbells overhand, backs of the hands facing forward.',
			'Elbows at your sides.',
			'Curl up until the hands are at shoulder height.',
			'Lower in 3 s.'
		],
		feel: 'Outer forearm.',
		mistakes: [{ wrong: 'The wrist bends.', fix: 'The hand stays in line with the forearm.' }],
		stop: 'Pain on the outside of the elbow.'
	},
	'cable-crunch': {
		name: 'Kneeling cable crunch',
		idea: 'Kneel in front of the cable and pull the rope down with your torso, as if curling up. Abs with real weight.',
		short: 'Ab training with weight, more effective than hundreds of crunches.',
		equipment: 'High cable, rope',
		focus: ['The movement comes from the abs, not the hips.', 'Ribs towards the pelvis.'],
		steps: [
			'Cable high, grab the rope, kneel in front of it.',
			'Hands next to your head, hips stay still.',
			'Curl the torso down, elbows towards the knees.',
			'Uncurl slowly.'
		],
		feel: 'Front abs.',
		mistakes: [{ wrong: 'Pulling with the arms.', fix: 'Hands stay at the head, the abs curl you down.' }],
		stop: 'Pain in the lower back.'
	},
	'hanging-knee-raise': {
		name: 'Hanging knee raise',
		idea: 'Hang from the bar or support yourself in the dip station and pull your knees to your chest. Lower abs and grip at the same time.',
		short: 'Lower abs, without swinging.',
		equipment: 'Pull-up bar or dip station',
		focus: ["Curl the pelvis up, don't just lift the legs.", 'No swinging.'],
		steps: [
			'Hang from the bar or support yourself in the dip station with straight arms.',
			'Shoulders active, body still.',
			'Pull the knees to the chest and curl the pelvis up.',
			'Lower slowly without swinging.'
		],
		feel: 'Lower abs, hip flexors.',
		mistakes: [{ wrong: 'Swinging.', fix: 'Slower, pause briefly at the bottom.' }],
		stop: 'Pain in the middle finger: use the dip station or straps.'
	},
	'ab-wheel': {
		name: 'Ab wheel',
		idea: 'On your knees, roll the wheel forward and pull it back with your abs. One of the hardest ab exercises.',
		short: 'Anti-extension for a very strong core.',
		equipment: 'Ab wheel',
		focus: ["Back stays rounded, don't sag.", 'Only as far as you can safely come back.'],
		steps: [
			'Kneel on a mat, wheel under the shoulders.',
			'Abs tight, pelvis slightly tucked.',
			'Roll forward slowly, as far as you can control.',
			'Pull back with your abs.'
		],
		feel: 'Whole abs.',
		mistakes: [{ wrong: 'Hips sag, arched back.', fix: 'Shorter range, pelvis tucked.' }],
		stop: 'Pain in the lower back.'
	},
	'hollow-hold': {
		name: 'Hollow hold',
		idea: 'Lie on your back like a banana, shoulders and legs just off the floor, lower back on the floor. Gymnast abs.',
		short: 'Static core tension, the basis for athleticism.',
		equipment: 'Mat',
		focus: ['Lower back stays on the floor.', 'Too hard? Bend the knees.'],
		steps: [
			'Lie on your back, stretch the arms overhead.',
			'Press the lower back into the floor.',
			'Lift the shoulders and straight legs just off the floor.',
			'Hold and breathe calmly.'
		],
		feel: 'Whole abs.',
		mistakes: [{ wrong: 'The back lifts off.', fix: 'Legs higher or bend the knees.' }],
		stop: 'Pain in the lower back.'
	},
	'cable-woodchop': {
		name: 'Cable woodchop',
		idea: 'Pull the handle diagonally from high to low as if chopping wood. Rotational power like throwing and hitting.',
		short: 'Power from rotation, very athletic.',
		equipment: 'Cable, handle',
		focus: ['The rotation comes from the hips and trunk.', 'Arms stay long.'],
		steps: [
			'Cable high, stand sideways, handle in both hands.',
			'Feet shoulder-width, knees slightly bent.',
			'Pull the handle diagonally down to the opposite hip, the hips turn along.',
			'Back under control. Switch sides.'
		],
		feel: 'Obliques.',
		mistakes: [{ wrong: 'Only from the arms.', fix: 'Pelvis and chest rotate together.' }],
		stop: 'Pain in the lower back.'
	},
	'suitcase-carry': {
		name: 'Suitcase carry',
		idea: 'Carry a heavy weight in one hand only and walk perfectly upright. The obliques keep you straight.',
		short: 'One-sided carry against tipping over.',
		equipment: 'One heavy dumbbell or kettlebell',
		focus: ["Don't lean to the side.", 'Shoulders level.'],
		steps: [
			'Take the weight in one hand, stand tall.',
			'Abs tight, shoulders level.',
			'Walk with calm steps.',
			'Switch hands after the time.'
		],
		feel: 'Obliques, grip.',
		mistakes: [{ wrong: 'Hanging towards the weight.', fix: 'Lighter, you stay vertical.' }],
		stop: 'Pain in the middle finger.'
	},
	'landmine-rotation': {
		name: 'Landmine rotation',
		idea: 'Move the end of a barbell with straight arms like a rainbow from one hip to the other. Powerful rotation.',
		short: 'Rotational strength for trunk and shoulders.',
		equipment: 'Barbell in a landmine holder or corner',
		focus: ['Arms long, the hips turn along.', 'Slow and controlled.'],
		steps: [
			'Hold the bar end with both hands in front of your chest, arms straight.',
			'Wide stance, abs tight.',
			'Move the bar in an arc to the right hip, the hips turn along.',
			'Over the top to the left hip. There and back is one rep.'
		],
		feel: 'Obliques, shoulders.',
		mistakes: [{ wrong: 'The back twists without the hips.', fix: 'Feet and hips turn along.' }],
		stop: 'Pain in the lower back.'
	},
	'bulgarian-split-squat': {
		name: 'Bulgarian split squat',
		idea: 'Back foot on a bench, sink deep into a squat on the front leg. One of the hardest single-leg exercises.',
		short: 'Single-leg squat for thighs and glutes.',
		equipment: 'Bench, dumbbells optional',
		focus: ['Front knee over the foot.', 'Torso slightly forward for more glutes.'],
		steps: [
			'Back to a bench, place the top of the back foot on the bench.',
			'Front foot far enough forward that the knee stays over the foot.',
			'Sink deep until the front thigh is almost horizontal.',
			'Press up through the front heel. Switch sides.'
		],
		feel: 'Front thighs, glutes.',
		mistakes: [{ wrong: 'Front foot too close to the bench.', fix: 'Place it further forward.' }],
		stop: 'Pain in the knee.'
	},
	'hack-squat': {
		name: 'Hack squat',
		idea: 'With your back against the angled pad, squat deep. The machine supports your back and the thighs get everything.',
		short: 'Heavy squat without load on the spine.',
		equipment: 'Hack squat machine',
		focus: ['Heels stay on the platform.', 'Deep and controlled.'],
		steps: [
			'Shoulders under the pads, back against the pad, feet shoulder-width in the middle.',
			'Release the safety, abs tight.',
			'Sink slowly and deep, knees point over the toes.',
			"Press up through the whole foot, don't lock the knees."
		],
		feel: 'Front thighs.',
		mistakes: [{ wrong: 'Heels lift.', fix: 'Place the feet a bit higher on the platform.' }],
		stop: 'Pain in the knee.'
	},
	'leg-extension': {
		name: 'Leg extension',
		idea: 'Seated, straighten your lower legs forward and up. Isolates the front thighs, lowering slowly makes it intense.',
		short: 'Thigh isolation, good for knee protection.',
		equipment: 'Leg extension machine',
		focus: ['Hold 1 s at the top.', '3 s down.'],
		steps: [
			'Backrest so the knees are at the pivot, front pad above the ankles.',
			'Grab the handles at the sides.',
			'Straighten the legs, squeeze the thighs for 1 s at the top.',
			'Back in 3 s.'
		],
		feel: 'Front thighs.',
		mistakes: [{ wrong: 'Kicking up with momentum.', fix: 'Slower, hold at the top.' }],
		stop: 'Pain in the knee.'
	},
	'leg-press': {
		name: 'Leg press',
		idea: 'Lying back, push the platform away with your legs. Very heavy leg work, safe and without balancing.',
		short: 'Basic exercise for strong legs.',
		equipment: 'Leg press',
		focus: ['Lower back stays against the pad.', "Don't lock the knees."],
		steps: [
			'Feet shoulder-width in the middle of the platform.',
			'Back firmly against the pad, grab the handles.',
			'Lower slowly until the knees are bent about 90°.',
			'Push away powerfully, keep the knees slightly bent at the top.'
		],
		feel: 'Thighs, glutes.',
		mistakes: [
			{
				wrong: 'The pelvis tucks under at the bottom.',
				fix: 'Only go as deep as your back stays against the pad.'
			}
		],
		stop: 'Pain in the knee or lower back.'
	},
	'seated-leg-curl': {
		name: 'Seated leg curl',
		idea: 'Seated, pull your lower legs under the seat. Sitting stretches the hamstrings, so they grow best.',
		short: 'Hamstrings isolated in the stretch.',
		equipment: 'Seated leg curl machine',
		focus: ['Torso slightly forward.', 'Slowly back.'],
		steps: [
			'Set the backrest so the knees are at the pivot, pad over the calves.',
			'Thigh pad tight.',
			'Pull the lower legs down and back, hold 1 s at the bottom.',
			'Back in 3 s.'
		],
		feel: 'Back of the thighs.',
		mistakes: [{ wrong: 'The hips lift off the seat.', fix: 'Set the thigh pad tighter.' }],
		stop: 'Cramp or pain in the knee.'
	},
	'lying-leg-curl': {
		name: 'Lying leg curl',
		idea: 'Lying face down, pull your heels to your butt. A classic for the back of the thighs.',
		short: 'Leg curl focused on the contraction.',
		equipment: 'Lying leg curl machine',
		focus: ['Hips stay on the bench.', 'Hold 1 s at the top.'],
		steps: [
			'Lie face down on the machine, knees just over the edge, pad over the heels.',
			'Grab the handles, hips down.',
			'Pull the heels to your butt, hold 1 s.',
			'Lower in 3 s.'
		],
		feel: 'Back of the thighs.',
		mistakes: [{ wrong: 'Hips lift.', fix: 'Less weight, the pelvis stays down.' }],
		stop: 'Cramp in the thigh.'
	},
	'nordic-curl': {
		name: 'Nordic curl',
		idea: 'Kneeling with your feet held down, let your body fall forward very slowly. Extremely effective against hamstring injuries.',
		short: 'Eccentric hamstring training, top-rated by sports science.',
		equipment: 'Partner, wall bars or a barbell to hook under',
		focus: ['Fall as slowly as possible.', 'Your hands catch you.'],
		steps: [
			'Kneel on a soft mat, heels under a bar or held by a partner.',
			'Body straight from knee to head, glutes tight.',
			'Sink forward as slowly as possible.',
			'Catch yourself with your hands and push back with their help.'
		],
		feel: 'Back of the thighs.',
		mistakes: [{ wrong: 'Bending at the hips.', fix: 'The body stays a plank.' }],
		stop: 'Sharp pain in the back of the thigh.'
	},
	'adductor-machine': {
		name: 'Adductor machine',
		idea: 'Seated, squeeze your legs together against the pads. Strengthens the inner thighs and stabilises the knees.',
		short: 'Inner thighs, important for hips and knees.',
		equipment: 'Adductor machine',
		focus: ['Open slowly.', 'Hold 1 s together.'],
		steps: [
			'Open the leg pads so you feel a comfortable stretch on the inside.',
			'Sit upright.',
			'Squeeze the legs together, hold 1 s.',
			'Open in 3 s.'
		],
		feel: 'Inner thighs.',
		mistakes: [{ wrong: 'Opening too wide.', fix: 'Only to a comfortable stretch.' }],
		stop: 'Pain in the groin.'
	},
	'copenhagen-plank': {
		name: 'Copenhagen plank',
		idea: 'In a side plank, put the top leg on a bench and push the hips up. The inner thigh holds you.',
		short: 'Strong adductors against groin injuries.',
		equipment: 'Bench',
		focus: ['Hips up.', 'Too hard? Knee on the bench instead of the foot.'],
		steps: [
			'Lie sideways next to a bench, forearm on the floor.',
			'Top leg on the bench: knee (easier) or foot (harder).',
			'Lift the hips until the body is straight, the bottom leg hangs loose.',
			'Hold, then switch sides.'
		],
		feel: 'Inner thighs, obliques.',
		mistakes: [{ wrong: 'Hips sag.', fix: 'Easier version with the knee on the bench.' }],
		stop: 'Pain in the groin.'
	},
	'sumo-goblet-squat': {
		name: 'Sumo squat',
		idea: 'Very wide stance, toes out, weight in front of the chest, sink deep. Hits the inner thighs.',
		short: 'Wide squat for adductors and glutes.',
		equipment: 'Dumbbell or kettlebell',
		focus: ['Knees point out over the toes.', 'Torso upright.'],
		steps: [
			'Feet clearly wider than shoulder-width, toes 45° out.',
			'Weight in front of the chest.',
			'Sink straight down, knees out.',
			'Press up, glutes tight at the top.'
		],
		feel: 'Inner thighs, glutes.',
		mistakes: [{ wrong: 'Knees cave in.', fix: 'Actively push them out.' }],
		stop: 'Pain in the knee or groin.'
	},
	'side-lunge': {
		name: 'Side lunge',
		idea: 'A big step to the side and sink deep into that leg while the other stays straight. Strength and mobility for the hips.',
		short: 'Sideways movement that everyday training lacks.',
		equipment: 'None, dumbbell optional',
		focus: ['Butt back.', 'Heel stays down.'],
		steps: [
			'Stand tall, feet together.',
			'Big step to the side.',
			'Sink back and down into the stepping leg, the other leg straight.',
			'Push back powerfully. Alternate sides.'
		],
		feel: 'Inner thighs, glutes.',
		mistakes: [{ wrong: 'The knee pushes far past the toes.', fix: 'Push the butt further back.' }],
		stop: 'Pain in the knee.'
	},
	'abductor-machine': {
		name: 'Abductor machine',
		idea: 'Seated, push your legs outward against the pads. Strengthens the outer hip, which keeps the knee stable.',
		short: 'Outer hip and side glutes.',
		equipment: 'Abductor machine',
		focus: ['Torso slightly forward for more glutes.', 'Hold 1 s out wide.'],
		steps: [
			'Pads on the outside of the knees.',
			'Sit upright or leaning slightly forward.',
			'Push the legs out, hold 1 s.',
			'Slowly back.'
		],
		feel: 'Outer hip, side glutes.',
		mistakes: [{ wrong: 'Using momentum.', fix: 'Slowly, hold out wide.' }],
		stop: 'Pain in the hip.'
	},
	'cable-hip-abduction': {
		name: 'Cable hip abduction',
		idea: 'With an ankle strap, move your leg out to the side. Targets the outer hip, one side at a time.',
		short: 'Standing hip abduction, good for knee stability.',
		equipment: 'Low cable, ankle strap',
		focus: ['Torso stays upright.', 'Slowly back.'],
		steps: [
			'Strap around the outer ankle, stand sideways to the tower.',
			'Hold on to the tower.',
			'Move the straight leg out to the side.',
			'Back in 2 s. Switch sides.'
		],
		feel: 'Outer hip.',
		mistakes: [{ wrong: 'The torso tips to the side.', fix: 'Smaller range, stay upright.' }],
		stop: 'Pain in the hip.'
	},
	'side-lying-leg-raise': {
		name: 'Side-lying leg raise',
		idea: 'Lying on your side, lift the straight top leg, heel first. Outer hip without equipment.',
		short: 'Simple, but very intense when done right.',
		equipment: 'Mat',
		focus: ['Heel leads, toes slightly down.', "Don't let the pelvis tip back."],
		steps: [
			'Lie on your side, bottom leg slightly bent.',
			'Top leg straight in line with the body.',
			'Lift the leg, heel first, toes pointing slightly down.',
			'Lower slowly. Switch sides.'
		],
		feel: 'Outer hip.',
		mistakes: [{ wrong: 'The leg drifts forward.', fix: 'Leg slightly behind the body line.' }],
		stop: 'Pain in the hip.'
	},
	'lateral-band-walk': {
		name: 'Lateral band walk',
		idea: 'A band around your knees or ankles, walk sideways in a slight squat. The outer hip burns after a few steps.',
		short: 'Hip activation, good before leg training.',
		equipment: 'Mini band',
		focus: ['Keep tension on the band.', 'Knees out.'],
		steps: [
			'Band just above the knees or around the ankles.',
			'Bend the knees slightly, torso slightly forward.',
			'Take small steps sideways, the band stays tight.',
			'The same number of steps back.'
		],
		feel: 'Outer hip, glutes.',
		mistakes: [{ wrong: 'Feet come together.', fix: 'Always keep tension in the band.' }],
		stop: 'Pain in the hip.'
	},
	clamshell: {
		name: 'Clamshell',
		idea: 'Lying on your side, open your knees like a clamshell while the feet stay together. Wakes up the side glutes.',
		short: 'Outer hip, good as a warm-up.',
		equipment: 'Mat, band optional',
		focus: ['Pelvis stays still.', 'Hold 1 s at the top.'],
		steps: [
			'Lie on your side, knees bent 90°, feet stacked.',
			'Tip the pelvis slightly forward.',
			'Open the top knee, the feet stay together.',
			'Close slowly. Switch sides.'
		],
		feel: 'Side glutes.',
		mistakes: [{ wrong: 'The pelvis rolls back along.', fix: 'Smaller range, pelvis still.' }],
		stop: 'Pain in the hip.'
	},
	'standing-calf-raise': {
		name: 'Standing calf raise',
		idea: 'Stand on a step and push up onto your toes, stretch deep at the bottom. Strong calves for jumping and sprinting.',
		short: 'Calves with a big range of motion.',
		equipment: 'Calf machine or step',
		focus: ['Stretch 2 s at the bottom.', 'Hold 1 s at the top.'],
		steps: [
			'Balls of the feet on the edge of the platform, shoulders under the pads.',
			'Knees straight, not locked.',
			'Push all the way up onto your toes, hold 1 s.',
			'Lower slowly and deep, stretch 2 s at the bottom.'
		],
		feel: 'Calf.',
		mistakes: [{ wrong: 'Short, fast bouncing.', fix: 'Full range, slowly.' }],
		stop: 'Pain in the Achilles tendon.'
	},
	'seated-calf-raise': {
		name: 'Seated calf raise',
		idea: 'Seated with weight on your knees, raise your heels. Hits the deeper calf muscle.',
		short: 'For the soleus, supports ankle and knee.',
		equipment: 'Seated calf machine',
		focus: ['Stretch deep at the bottom.', 'Hold at the top.'],
		steps: [
			'Sit down, balls of the feet on the edge, pad on the thighs.',
			'Release the safety.',
			'Push the heels as high as possible, hold 1 s.',
			'Lower slowly all the way down.'
		],
		feel: 'Lower calf.',
		mistakes: [{ wrong: 'Half range.', fix: 'Fully stretched at the bottom, all the way up at the top.' }],
		stop: 'Pain in the Achilles tendon.'
	},
	'leg-press-calf-raise': {
		name: 'Leg press calf raise',
		idea: 'Only the balls of your feet on the platform, push it away with your calves. Very heavy loads possible without loading the back.',
		short: 'Heavy calf training on the leg press.',
		equipment: 'Leg press',
		focus: ['Knees slightly bent, never locked.', 'Safety within reach.'],
		steps: [
			'Sit in the leg press, balls of the feet at the bottom of the platform, heels free.',
			'Knees almost straight.',
			'Push the platform away with the balls of your feet.',
			'Slowly back, stretch deep.'
		],
		feel: 'Calf.',
		mistakes: [{ wrong: 'Knees locked.', fix: 'Keep them slightly bent.' }],
		stop: 'Pain in the knee or Achilles tendon.'
	},
	'single-leg-calf-raise': {
		name: 'Single-leg calf raise',
		idea: 'On one leg on a stair step, rise high onto your toes and sink deep. Surprisingly hard without equipment.',
		short: 'Calf without equipment, one side at a time.',
		equipment: 'Step or stairs',
		focus: ['Slowly, stretch at the bottom.', 'Only hold on for balance.'],
		steps: [
			'Stand with the ball of one foot on the edge of a step, hold on.',
			'Bend the other leg.',
			'Push all the way up onto your toes.',
			'Lower slowly and deep. Switch sides.'
		],
		feel: 'Calf.',
		mistakes: [{ wrong: 'Pulling up with the arms.', fix: 'Hand only for balance.' }],
		stop: 'Pain in the Achilles tendon.'
	},
	'pogo-jumps': {
		name: 'Pogo jumps',
		idea: 'Quick little jumps only from the ankles, knees almost straight, like a bouncy ball. Makes calves and tendons springy.',
		short: 'Reactive strength for running and jumping.',
		equipment: 'None',
		focus: ['Short ground contact.', 'Knees stay almost straight.'],
		steps: [
			'Feet hip-width, arms loose.',
			'Knees almost straight, jump only from the ankles.',
			'Stay on the ground as briefly as possible.',
			'Steady rhythm until the time is up.'
		],
		feel: 'Calves, Achilles tendon.',
		mistakes: [{ wrong: 'Jumping from the knees.', fix: 'Only the ankles work.' }],
		stop: 'Pain in the Achilles tendon or shin.'
	},
	'chin-tuck': {
		name: 'Chin tuck',
		idea: 'Slide your chin straight back as if making a double chin. Against desk neck.',
		short: 'Deep neck muscles for good posture.',
		equipment: 'None',
		focus: ['Eyes stay level.', 'Hold 2 s.'],
		steps: [
			'Sit or stand tall.',
			'Look straight ahead.',
			"Slide the chin straight back, don't nod down.",
			'Hold 2 s, release.'
		],
		feel: 'Deep in the neck.',
		mistakes: [{ wrong: 'The head nods down.', fix: 'Glide straight back like a drawer.' }],
		stop: 'Dizziness or tingling in the arms.'
	},
	'neck-iso': {
		name: 'Neck hold',
		idea: 'Place your hand on your forehead, back or side of your head and press gently into it without moving. Gently builds strength.',
		short: 'Isometric neck training in four directions.',
		equipment: 'None',
		focus: ['Only half effort.', 'Keep breathing calmly.'],
		steps: [
			'Place a hand on your forehead.',
			'Press the head into the hand with half effort, nothing moves, 10 s.',
			'The same at the back of the head, then each side.',
			'Relax.'
		],
		feel: 'Neck all around.',
		mistakes: [{ wrong: 'Pressing too hard.', fix: 'Half effort is enough.' }],
		stop: 'Pain or dizziness.'
	},
	'plate-neck-flexion': {
		name: 'Plate neck flexion',
		idea: 'On your back on the bench, head over the edge, a light plate on your forehead, bring your chin to your chest. A strong front neck.',
		short: 'Front neck, a protection for head and spine in sports.',
		equipment: 'Bench, light plate, towel',
		focus: ['Start very light.', 'Slowly.'],
		steps: [
			'Lie on your back on a bench, head free over the edge.',
			'Towel on the forehead, light plate on top, secure it with your hands.',
			'Slowly bring the chin to the chest.',
			'Slowly back to horizontal.'
		],
		feel: 'Front of the neck.',
		mistakes: [{ wrong: 'Too heavy, jerky.', fix: 'Start with 1–2.5 kg.' }],
		stop: 'Pain or dizziness.'
	},
	'plate-neck-extension': {
		name: 'Plate neck extension',
		idea: 'Face down on the bench, head over the edge, a light plate on the back of your head, lift your head. Strengthens the back of the neck.',
		short: 'Back of the neck for posture and stability.',
		equipment: 'Bench, light plate, towel',
		focus: ['Only up to in line with the spine.', 'Slowly.'],
		steps: [
			'Lie face down on a bench, head free over the edge.',
			'Towel and light plate on the back of the head, secure with your hands.',
			'Lift the head until in line with the spine.',
			'Lower slowly.'
		],
		feel: 'Back of the neck.',
		mistakes: [{ wrong: 'Head far back.', fix: 'Only up to a straight line.' }],
		stop: 'Pain or dizziness.'
	},
	'neck-side-iso': {
		name: 'Side neck hold',
		idea: 'Lying on your side or standing, press your head sideways into your own hand. Balances one-sided strain.',
		short: 'Side of the neck, gentle and safe.',
		equipment: 'None',
		focus: ['Half effort.', 'Both sides equally long.'],
		steps: [
			'Sit tall, hand on the right side of the head.',
			'Press the head into the hand with half effort, nothing moves.',
			'Hold 10 to 20 s.',
			'Switch sides.'
		],
		feel: 'Side of the neck.',
		mistakes: [{ wrong: 'The shoulder shrugs up.', fix: 'Keep the shoulders down.' }],
		stop: 'Pain or tingling.'
	},
	'crunch-pause': {
		name: 'Paused crunch',
		idea: 'On your back, curl your shoulders up and hold tight for 2 s at the top. Without momentum the classic crunch gets really hard.',
		short: 'Upper abs without equipment, with holding instead of speed.',
		equipment: 'Mat',
		focus: ['Pull the ribs towards the pelvis.', 'Hold 2 s at the top, chin relaxed.'],
		steps: [
			'Lie on your back, feet flat, fingertips at your temples.',
			'Press the lower back slightly into the floor.',
			'Curl head and shoulders up until the shoulder blades are just off the floor, hold 2 s.',
			'Lower slowly.'
		],
		feel: 'Upper abs.',
		mistakes: [{ wrong: 'Pulling on the head.', fix: 'Hands only at the temples, the abs do the curling.' }],
		stop: 'Pain in the neck or lower back.'
	},
	'reverse-crunch': {
		name: 'Reverse crunch',
		idea: 'On your back, curl your pelvis and lift your knees towards your chest, as if peeling your butt off the floor. Hits the lower abs.',
		short: 'Lower abs by curling the pelvis.',
		equipment: 'Mat or bench',
		focus: ['The pelvis rolls, not just the legs.', 'Lower slowly.'],
		steps: [
			'Lie on your back, hands at your sides or holding a bench behind your head.',
			'Knees at 90° above the hips.',
			'Curl the pelvis up off the floor, knees towards the chest.',
			'Roll down in 3 s until the pelvis is down again.'
		],
		feel: 'Lower abs.',
		mistakes: [{ wrong: 'Throwing the legs with momentum.', fix: 'Slowly, the movement is small.' }],
		stop: 'Pain in the lower back.'
	},
	'db-overhead-extension': {
		name: 'Dumbbell overhead triceps extension',
		idea: 'Lower a dumbbell behind your head with both hands and extend it up. Stretches the long triceps head, the biggest part of the arm.',
		short: 'Long triceps head from the stretch.',
		equipment: 'One dumbbell, bench with backrest',
		focus: ['Elbows point forward.', 'Deep behind, but pain-free.'],
		steps: [
			'Sit upright on a bench with a backrest, grab the dumbbell with both hands at the top end.',
			'Extend the dumbbell overhead.',
			'Lower slowly behind the head, elbows stay narrow.',
			'Extend back up.'
		],
		feel: 'Back and top of the triceps.',
		mistakes: [{ wrong: 'Arched back.', fix: 'Ribs down, back against the pad.' }],
		stop: 'Pain at the back of the elbow or in the shoulder.'
	},
	'lying-db-extension': {
		name: 'Lying dumbbell triceps extension',
		idea: 'Lie on the bench and lower the dumbbells next to your head, only the forearms move. A classic for thick triceps.',
		short: 'Triceps with dumbbells, a neutral grip spares the elbow.',
		equipment: 'Dumbbells, flat bench',
		focus: ['Upper arms stay still.', 'Palms facing each other.'],
		steps: [
			'Lie on the flat bench, dumbbells above the chest, palms facing each other.',
			'Tilt the upper arms slightly towards the head.',
			'Lower the dumbbells next to the ears, only bend the elbows.',
			'Extend back up.'
		],
		feel: 'Triceps.',
		mistakes: [{ wrong: 'Elbows drift outward.', fix: 'Elbows point to the ceiling.' }],
		stop: 'Pain in the elbow.'
	},
	'rope-hammer-curl': {
		name: 'Cable rope hammer curl',
		idea: 'Curl a rope on the cable with thumbs up. Hits the muscle under the biceps that makes the arm thicker, and spares the elbow.',
		short: 'Elbow flexors with a neutral grip on the cable.',
		equipment: 'Low cable, rope',
		focus: ['Elbows at your sides.', 'Hold 1 s at the top.'],
		steps: [
			'Cable at the bottom, grab the rope, thumbs pointing up.',
			'Stand tall, elbows at your sides.',
			'Curl the rope to the shoulders, hold 1 s.',
			'Lower in 3 s.'
		],
		feel: 'Elbow flexors, outer forearm.',
		mistakes: [{ wrong: 'The torso swings.', fix: 'Lighter, torso still.' }],
		stop: 'Pulling at the elbow.'
	},
	'bent-knee-calf-raise': {
		name: 'Bent-knee calf raise',
		idea: 'Stand on a step with your knees clearly bent and raise your heels. With bent knees the deep calf works.',
		short: 'Soleus without equipment.',
		equipment: 'Step',
		focus: ['The knee stays bent the whole time.', 'Stretch at the bottom.'],
		steps: [
			'Stand with the balls of your feet on a step, hold on.',
			'Bend the knees about 30° and keep them there.',
			'Push the heels as high as possible, hold 1 s.',
			'Lower slowly and deep.'
		],
		feel: 'Lower, deep calf.',
		mistakes: [
			{ wrong: 'The knee straightens along.', fix: 'The knee stays bent, otherwise the upper calf works.' }
		],
		stop: 'Pain in the Achilles tendon.'
	},
	'wall-sit-calf-raise': {
		name: 'Wall sit with heel raises',
		idea: 'Sit in a wall sit and raise your heels alternately or together. Burns in calves and thighs at once.',
		short: 'Deep calf and thighs without equipment.',
		equipment: 'Wall',
		focus: ['Back against the wall, knees 90°.', 'Heels all the way up.'],
		steps: [
			'Back against the wall, slide down until the knees are bent about 90°.',
			'Feet hip-width, knees over the heels.',
			'Raise and lower both heels without losing height.',
			'Until the reps are done, then stand up.'
		],
		feel: 'Calf, front thighs.',
		mistakes: [{ wrong: 'The butt slides up.', fix: 'Hold the position, rather fewer reps.' }],
		stop: 'Pain in the knee.'
	},
	'deficit-pushup': {
		name: 'Deficit push-up',
		idea: 'Put your hands on two dumbbells or handles and sink lower than your hands. The chest gets maximally stretched, exactly where it grows most.',
		short: 'Push-up with extra range in the stretch.',
		equipment: 'Two dumbbells or push-up handles, raised',
		focus: ['Chest lower than the hands.', 'Hold 1 s in the stretch at the bottom.'],
		steps: [
			'Put two dumbbells or high handles on the floor slightly wider than shoulder-width.',
			'Hands on the handles, body a plank, on your knees if needed.',
			'Sink slowly below the handles until the chest is clearly stretched, hold 1 s.',
			'Press up powerfully.'
		],
		feel: 'Chest, especially in the stretch.',
		mistakes: [
			{
				wrong: 'Shoulders roll forward at the bottom.',
				fix: 'Shoulder blades together, only as deep as comfortable.'
			}
		],
		stop: 'Sharp pain at the front of the shoulder.'
	},
	'lengthened-cable-fly': {
		name: 'Cable fly with lengthened partials',
		idea: 'First full reps, then at the end only small movements deep in the stretch. Recent studies show this is especially effective for muscle growth.',
		short: 'Flyes with partial reps in the stretch as a set finisher.',
		equipment: 'Cable machine, two handles',
		focus: ['When full reps no longer work: half reps in the stretch.', 'Slow and controlled.'],
		steps: [
			'Cables at shoulder height, grab the handles, step forward.',
			'Do full flyes until just short of your limit.',
			'Then only the back half of the movement: from the stretch to the middle and back.',
			'As many partial reps as you can do cleanly.'
		],
		feel: 'Chest, intense burn in the stretch.',
		mistakes: [{ wrong: 'Collapsing into the shoulder.', fix: 'Chest stays open, elbows slightly bent.' }],
		stop: 'Pain at the front of the shoulder.'
	},
	'incline-cable-fly': {
		name: 'Incline cable fly',
		idea: 'Lie on an incline bench between two cables and bring your arms together over the upper chest. Constant tension for the upper chest.',
		short: 'Upper chest isolated with cable tension the whole way.',
		equipment: 'Cable machine, incline bench',
		focus: ['Bench at 30°.', 'Squeeze 1 s at the top.'],
		steps: [
			'Place the incline bench between two cables, cables at the bottom.',
			'Lie down, grab the handles, arms out to the sides, elbows slightly bent.',
			'Bring the arms together in an arc over the upper chest.',
			'Slowly back into the stretch.'
		],
		feel: 'Upper chest.',
		mistakes: [{ wrong: 'Arms bend and straighten.', fix: 'The elbow angle stays the same.' }],
		stop: 'Pain at the front of the shoulder.'
	},
	'single-arm-crossover': {
		name: 'Single-arm cable crossover',
		idea: 'With one arm, pull the handle across your body to the opposite hip. The hand crosses the midline, so the chest contracts as much as possible.',
		short: 'One-sided fly with extra contraction.',
		equipment: 'Cable, single handle',
		focus: ['Hand past the midline of the body.', 'Free hand on your chest: feel the muscle.'],
		steps: [
			'Cable at shoulder height or a bit higher, stand sideways, handle in the outer hand.',
			'Arm out to the side, slightly bent, chest open.',
			'Pull the handle across your body to the opposite hip, hold 1 s.',
			'Slowly back. Switch sides.'
		],
		feel: 'Chest, especially the inner part.',
		mistakes: [{ wrong: 'The torso rotates along.', fix: 'The trunk stays firm, only the arm moves.' }],
		stop: 'Pain at the front of the shoulder.'
	},
	'behind-back-lateral': {
		name: 'Behind-the-back cable lateral raise',
		idea: 'The cable runs behind your back to your hand. The shoulder starts stretched, the variation with the strongest stimulus for broad shoulders.',
		short: 'Lateral raise from the stretch, an insider tip for wide shoulders.',
		equipment: 'Low cable, single handle',
		focus: ['Lead with the elbow.', 'Slowly back behind the body.'],
		steps: [
			'Stand sideways to the cable tower, cable all the way down.',
			'Grab the handle with the outer hand, the cable runs behind your back.',
			'Raise the arm to the side up to shoulder height.',
			'Back in 3 s until the hand is slightly behind the hip.'
		],
		feel: 'Side shoulder.',
		mistakes: [{ wrong: 'Shoulder shrugs up.', fix: 'Lighter, the shoulder stays down.' }],
		stop: 'Sharp pain in the shoulder.'
	},
	'lean-away-lateral': {
		name: 'Lean-away lateral raise',
		idea: "Hold on to a post, lean away from it and do lateral raises with the outer hand. The lean lengthens the shoulder's path.",
		short: 'Lateral raise with a bigger range of motion, no cable needed.',
		equipment: 'Dumbbell, post to hold on to',
		focus: ['Body stays straight like a plank.', 'Up to shoulder height.'],
		steps: [
			'Stand next to a post and grab it with one hand.',
			'Feet close to the post, lean the body away at an angle.',
			'With the outer hand, raise the dumbbell to the side up to shoulder height.',
			'Lower slowly. Switch sides.'
		],
		feel: 'Side shoulder.',
		mistakes: [{ wrong: 'Using momentum.', fix: 'Slowly and without hip movement.' }],
		stop: 'Sharp pain in the shoulder.'
	},
	'cable-y-raise': {
		name: 'Cable Y raise',
		idea: 'Grab two cables crossed over and pull your arms up and out into a Y. Shoulder and lower traps work together.',
		short: 'Creative shoulder exercise for width and healthy shoulder blades.',
		equipment: 'Cable machine, two low cables',
		focus: ['Thumbs point up.', 'Only to the Y, not higher.'],
		steps: [
			'Both cables all the way down, grab the cable ends crossed over without handles.',
			'Stand in the middle, arms crossed in front of the body.',
			'Pull the arms up and out into a Y.',
			'Slowly back to crossed.'
		],
		feel: 'Side shoulder, lower traps.',
		mistakes: [{ wrong: 'Shoulders creep to the ears.', fix: 'Shoulder blades down, less weight.' }],
		stop: 'Pain in the shoulder.'
	},
	'meadows-row': {
		name: 'Meadows row',
		idea: 'Stand sideways next to the end of a barbell and pull it up one-armed like starting a lawnmower. Named after a bodybuilder, a favourite of many pros.',
		short: 'Single-arm row with a big stretch for the wide back.',
		equipment: 'Barbell in a landmine or corner',
		focus: ['Elbow back and up.', 'Let it get fully long at the bottom.'],
		steps: [
			'Stand sideways to the bar end, split stance, torso bent forward.',
			'Free forearm on the front thigh.',
			'Grab the thick end of the bar overhand and pull it to your hip.',
			'Lower slowly into the stretch. Switch sides.'
		],
		feel: 'Wide back, rear shoulder.',
		mistakes: [{ wrong: 'Back rounds.', fix: 'Chest out, back flat.' }],
		stop: 'Pain in the lower back or elbow.'
	},
	'kneeling-high-row': {
		name: 'Kneeling high cable row',
		idea: 'Kneeling, pull a handle from high above down to your hip with a slight twist. Feels like a one-arm pull-up, just more controlled.',
		short: 'Lat exercise with a full stretch and rotation.',
		equipment: 'High cable, single handle',
		focus: ['Get fully long at the top.', 'Elbow to the hip.'],
		steps: [
			'Cable all the way up, kneel in front of it, handle in one hand.',
			'Arm long overhead, torso leaning slightly to the side.',
			'Pull the handle to the hip, elbow brushing the body.',
			'Slowly back, stretch at the top. Switch sides.'
		],
		feel: 'Wide back.',
		mistakes: [{ wrong: 'Pulling with the biceps.', fix: 'The hand is just a hook, the elbow leads.' }],
		stop: 'Pain in the elbow.'
	},
	'db-pullover': {
		name: 'Dumbbell pullover',
		idea: 'Lie across the bench and move a dumbbell with almost straight arms behind your head and back. Stretches lats and chest at once, an old-school classic.',
		short: 'Lats and chest in one wide arc.',
		equipment: 'Dumbbell, flat bench',
		focus: ['Arms almost straight.', 'Only as far back as the shoulder is free.'],
		steps: [
			'Lie on your back on a bench, dumbbell in both hands above the chest.',
			'Arms almost straight.',
			'Lower the dumbbell in an arc behind your head, breathe in.',
			'Pull it back over the chest with your back.'
		],
		feel: 'Wide back, chest.',
		mistakes: [{ wrong: 'Arms bend a lot.', fix: 'Elbows stay slightly bent and fixed.' }],
		stop: 'Pain in the shoulder.'
	},
	't-bar-row': {
		name: 'T-bar row',
		idea: 'Stand over the bar and pull it to your chest with both hands. Heavy rowing for a thick back.',
		short: 'Classic heavy rowing.',
		equipment: 'T-bar or barbell with handle',
		focus: ['Back flat.', 'Chest out.'],
		steps: [
			'Stand over the bar, grab the handle, knees bent.',
			'Hips back, back flat, torso about 45°.',
			'Pull the handle to the lower chest, shoulder blades together.',
			'Lower under control.'
		],
		feel: 'Mid back.',
		mistakes: [{ wrong: 'Back rounds.', fix: 'Less weight, chest out.' }],
		stop: 'Pain in the lower back.'
	},
	'spider-curl': {
		name: 'Spider curl',
		idea: 'Face down on the incline bench, arms hanging vertically, curl the dumbbells up. No momentum possible, and it burns hard at the top.',
		short: 'Biceps in the shortened position, ideal as a finisher.',
		equipment: 'Dumbbells, incline bench',
		focus: ['Upper arms vertical.', 'Squeeze hard for 1 s at the top.'],
		steps: [
			'Incline bench at 45°, lie face down, chest at the edge.',
			'Arms hang straight down.',
			'Curl the dumbbells up, hold 1 s at the top.',
			'Lower slowly.'
		],
		feel: 'Biceps, especially at the top.',
		mistakes: [{ wrong: 'Elbows drift forward.', fix: 'Upper arms stay vertical.' }],
		stop: 'Pulling at the elbow.'
	},
	'drag-curl': {
		name: 'Drag curl',
		idea: 'As you curl up, pull your elbows back so the dumbbells slide up along your body. Takes the shoulder out, the biceps does everything.',
		short: 'Biceps curl without help from the shoulder.',
		equipment: 'Dumbbells or bar',
		focus: ['The dumbbells drag along the body.', 'Elbows go back.'],
		steps: [
			'Stand tall, dumbbells in front of the thighs.',
			'As you curl, move the elbows back.',
			'Dumbbells close to the body up to the chest.',
			'Slowly back along the same path.'
		],
		feel: 'Biceps.',
		mistakes: [{ wrong: 'The dumbbells move away from the body.', fix: 'Pull them along the body.' }],
		stop: 'Pulling at the elbow.'
	},
	'zottman-curl': {
		name: 'Zottman curl',
		idea: 'Curl up normally, turn your hands over at the top and lower slowly with an overhand grip. Biceps up, forearm down: two muscles in one rep.',
		short: 'Biceps and forearm extensors, good for healthy elbows.',
		equipment: 'Dumbbells',
		focus: ['Turn at the top.', 'Down in 3 s.'],
		steps: [
			'Stand tall, dumbbells with an underhand grip.',
			'Curl up to shoulder height.',
			'Turn the hands at the top, backs of the hands up.',
			'Lower overhand in 3 s, turn back at the bottom.'
		],
		feel: 'Biceps, outer forearm.',
		mistakes: [{ wrong: 'Too heavy for the way down.', fix: 'Choose the weight for the overhand part.' }],
		stop: 'Pain on the outside of the elbow.'
	},
	'overhead-cable-curl': {
		name: 'Overhead cable curl',
		idea: 'Between two cables at shoulder height, curl your hands to your head like a double biceps pose. A fun pump exercise.',
		short: 'Biceps with cables, a very strong contraction.',
		equipment: 'Cable machine, two high cables',
		focus: ['Upper arms stay horizontal.', 'Hold the pose for 1 s.'],
		steps: [
			'Both cables at shoulder height or higher, grab the handles, stand in the middle.',
			'Arms straight out to the sides, palms up.',
			'Curl the hands towards your head, upper arms stay horizontal.',
			'Hold 1 s, extend slowly.'
		],
		feel: 'Biceps, especially at the top.',
		mistakes: [{ wrong: 'Upper arms drop.', fix: 'Less weight, upper arms up.' }],
		stop: 'Pulling at the elbow.'
	},
	'jm-press': {
		name: 'JM press',
		idea: 'A mix of close-grip bench press and triceps extension: the bar sinks towards your chin, elbows point forward. Invented for very strong triceps.',
		short: 'Heavy triceps exercise, only once the elbow is calm.',
		equipment: 'Barbell or Smith machine, flat bench',
		focus: ['Elbows point towards the feet.', 'Start light.'],
		steps: [
			'Lie on your back on the bench, grab the bar narrow, arms straight over the chest.',
			'Elbows forward towards the feet, not out to the side.',
			'Lower the bar towards the chin, the elbows bend and drift slightly forward.',
			'Extend back up powerfully.'
		],
		feel: 'Triceps.',
		mistakes: [{ wrong: 'Doing it like a normal bench press.', fix: 'Elbows forward, bar to the chin.' }],
		stop: 'Pain in the elbow: skip the exercise.'
	},
	'tate-press': {
		name: 'Tate press',
		idea: 'On your back, hold the dumbbells above your chest, elbows out, and tip the dumbbells down to your chest. Unusual, but the triceps burns.',
		short: 'Triceps with the elbows flared out.',
		equipment: 'Dumbbells, flat bench',
		focus: ['Light weight.', 'Only the forearms move.'],
		steps: [
			'Lie on your back on the bench, dumbbells above the chest, palms towards your feet.',
			'Elbows point out.',
			'Tip the dumbbells to the chest until they almost touch.',
			'Extend back up.'
		],
		feel: 'Outer triceps.',
		mistakes: [{ wrong: 'The upper arms move along.', fix: 'Upper arms stay still.' }],
		stop: 'Pain in the elbow.'
	},
	'katana-extension': {
		name: 'Katana cable extension',
		idea: 'Extend the handle up and out from behind your head, as if drawing a sword from your back. Long triceps head in a full stretch.',
		short: 'Single-arm triceps extension from the stretch.',
		equipment: 'Cable, single handle',
		focus: ['Elbow points up and forward.', 'Stretch deep behind.'],
		steps: [
			'Cable at the bottom, back to the tower, handle in one hand behind the head.',
			'Elbow points up, hand behind the head.',
			'Extend the arm up at an angle.',
			'Slowly back into the stretch. Switch sides.'
		],
		feel: 'Back and top of the triceps.',
		mistakes: [{ wrong: 'The elbow drops to the side.', fix: 'The elbow points up and forward.' }],
		stop: 'Pain at the back of the elbow.'
	},
	'plate-pinch': {
		name: 'Plate pinch',
		idea: 'Hold two smooth plates, smooth sides out, between your thumb and fingers. Brutal for the grip.',
		short: 'Grip strength with the fingers.',
		equipment: 'Two weight plates',
		focus: ['Fingers straight.', 'Start light because of the middle finger.'],
		steps: [
			'Stack two identical plates, smooth sides out.',
			'Grip with the thumb on one side and the fingers on the other.',
			'Lift and hold.',
			'Set down under control.'
		],
		feel: 'Fingers, forearm.',
		mistakes: [{ wrong: 'The plates slip.', fix: 'Lighter plates, shorter holds.' }],
		stop: 'Pain in the middle finger.'
	},
	'stir-the-pot': {
		name: 'Stir the pot',
		idea: 'In a forearm plank on an exercise ball, move your elbows in circles as if stirring a pot. Brutal for the whole core.',
		short: 'Forearm plank with movement, one of the strongest core stimuli according to sports science.',
		equipment: 'Exercise ball',
		focus: ['Hips stay still.', 'Small circles.'],
		steps: [
			'Forearms on an exercise ball, feet back, body straight.',
			'Abs and glutes tight.',
			'Stir small circles with your elbows.',
			'Change direction halfway.'
		],
		feel: 'Whole core.',
		mistakes: [{ wrong: 'Hips sag.', fix: 'Feet wider, circles smaller.' }],
		stop: 'Pain in the lower back.'
	},
	'reverse-hyper': {
		name: 'Reverse hyperextension',
		idea: 'Lie face down on a high bench with your legs hanging and lift your legs back and up. Strengthens the glutes and lower back while relieving it.',
		short: 'Glutes and lower back, popular for back care.',
		equipment: 'Reverse hyper machine or high bench',
		focus: ['Glutes tight at the top.', 'Only up to the line.'],
		steps: [
			'Lie face down on a high bench, hips at the edge, legs hanging.',
			'Hold on with your hands.',
			'Lift the straight legs back and up until in line with the body.',
			'Lower slowly.'
		],
		feel: 'Glutes, lower back.',
		mistakes: [{ wrong: 'Swinging into an arched back.', fix: 'Only up to the line, controlled.' }],
		stop: 'Sharp pain in the back.'
	},
	'frog-pump': {
		name: 'Frog pump',
		idea: 'On your back, soles of the feet together, knees falling out, push the hips up quickly. Sounds odd, pumps the glutes like little else.',
		short: 'Glute finisher without equipment.',
		equipment: 'Mat',
		focus: ['Glutes tight at the top.', 'Fast rhythm.'],
		steps: [
			'On your back, soles together, knees falling out.',
			'Feet close to the butt.',
			'Push the hips up, squeeze the glutes hard at the top.',
			'Lower and go straight back up.'
		],
		feel: 'Glutes.',
		mistakes: [{ wrong: 'Arched back at the top.', fix: 'Ribs down, only the pelvis lifts.' }],
		stop: 'Pain in the groin.'
	},
	'b-stance-hip-thrust': {
		name: 'B-stance hip thrust',
		idea: 'A hip thrust where one foot only supports lightly with the heel. Almost single-leg but stable, each side works on purpose.',
		short: 'One-sided glute training with heavy weight.',
		equipment: 'Bench, barbell or dumbbell',
		focus: ['The working leg does 80 percent.', 'Hold 1 s at the top.'],
		steps: [
			'Shoulders on the bench, weight on the hips.',
			'One foot normal, the other slightly forward, only the heel on the floor.',
			'Push the hips up through the working leg.',
			'Lower slowly. Switch sides.'
		],
		feel: 'Glutes, hamstrings.',
		mistakes: [{ wrong: 'The pelvis tips to the side.', fix: 'Hips stay level.' }],
		stop: 'Pain in the lower back.'
	},
	'sissy-squat': {
		name: 'Sissy squat',
		idea: 'Stand on your toes and push your knees far forward while your body leans back like a plank. An extreme stimulus for the front thighs.',
		short: 'Quads in the stretch, without any weight.',
		equipment: 'Post to hold on to or sissy squat bench',
		focus: ['Hips stay straight.', 'Only as deep as the knee likes.'],
		steps: [
			'Stand next to a post and hold on, go up on the balls of your feet.',
			'Hips straight, body straight.',
			'Push the knees forward and lean the body back.',
			'As deep as comfortable, then back up.'
		],
		feel: 'Front thighs.',
		mistakes: [{ wrong: 'Bending at the hips.', fix: 'The body stays one line from knee to head.' }],
		stop: 'Pain in the knee.'
	},
	'heel-elevated-goblet': {
		name: 'Heel-elevated goblet squat',
		idea: 'Heels on a plate, weight in front of the chest, sit upright and deep. The knees travel far forward and the front thighs get everything.',
		short: 'Squat focused on the front thighs.',
		equipment: 'Dumbbell, wedge or plates',
		focus: ['Stay upright.', 'All the way down.'],
		steps: [
			'Heels on a plate or wedge, feet close together.',
			'Dumbbell in front of the chest.',
			'Sink deep and upright, knees far forward.',
			'Press up.'
		],
		feel: 'Front thighs.',
		mistakes: [{ wrong: 'The torso tips forward.', fix: 'Heels higher, chest up.' }],
		stop: 'Pain in the knee.'
	},
	'reverse-nordic': {
		name: 'Reverse Nordic',
		idea: 'Kneel upright and slowly lean your straight body back. Stretches and strengthens the front thighs and protects the knees.',
		short: 'Eccentric quad training without equipment.',
		equipment: 'Mat',
		focus: ['Hips straight.', 'Only as far as you can control.'],
		steps: [
			'Kneel upright on a soft surface, feet flat.',
			'Glutes tight, body straight from knee to head.',
			'Lean back slowly.',
			'Pull yourself back forward with your thighs.'
		],
		feel: 'Front thighs.',
		mistakes: [{ wrong: 'Bending at the hips.', fix: 'Glutes tight, stay straight.' }],
		stop: 'Pain in the knee.'
	},
	'sliding-leg-curl': {
		name: 'Sliding leg curl',
		idea: 'In a bridge, slide your heels away on a towel and pull them back in. A leg curl machine for home.',
		short: 'Hamstrings over the knee without equipment.',
		equipment: 'Towel on a smooth floor or sliders',
		focus: ['Hips stay up.', 'Slide away slowly.'],
		steps: [
			'On your back, heels on a towel on a smooth floor.',
			'Lift the hips into a bridge.',
			'Slowly slide the heels away until the legs are almost straight.',
			'Pull the heels back in, hips stay up.'
		],
		feel: 'Back of the thighs.',
		mistakes: [{ wrong: 'Hips drop.', fix: 'Glutes tight.' }],
		stop: 'Cramp in the back of the thigh.'
	},
	'donkey-calf-raise': {
		name: 'Donkey calf raise',
		idea: 'Hips bent, torso supported forward on a bench, rise onto your toes and sink deep. Maximum calf stretch.',
		short: 'Calf in a deep stretch, an old-school insider tip.',
		equipment: 'Donkey machine or step and bench',
		focus: ['Stretch 2 s at the bottom.', 'Knees straight.'],
		steps: [
			'Balls of the feet on a step, torso bent 90° forward and supported on a bench.',
			'Knees straight, not locked.',
			'All the way up onto your toes.',
			'Lower slowly and deep, stretch 2 s.'
		],
		feel: 'Calf.',
		mistakes: [{ wrong: 'Bouncing instead of a full movement.', fix: 'Slowly, full range.' }],
		stop: 'Pain in the Achilles tendon.'
	},
	'barbell-bench': {
		name: 'Barbell bench press',
		idea: 'Lie on the bench and press the barbell up from your chest. The best-known strength exercise for the chest.',
		short: 'The classic for chest, shoulders and triceps.',
		equipment: 'Barbell, flat bench with rack',
		focus: ['Shoulder blades together and down.', 'Bar to the lower chest, elbows 45°.'],
		steps: [
			'Lie under the bar, eyes under the bar, feet firm on the floor.',
			'Grip a little wider than shoulder-width, shoulder blades together, a small arch in the upper back.',
			'Unrack the bar and lower it under control to the lower chest.',
			'Press up powerfully, slightly towards your face.'
		],
		feel: 'Chest, front shoulder, triceps.',
		mistakes: [
			{ wrong: 'Elbows flared 90° to the side.', fix: 'Elbows about 45° to the body.' },
			{ wrong: 'Bouncing the bar off the chest.', fix: 'Touch briefly, then press.' }
		],
		stop: 'Pain in the shoulder, elbow or wrist.'
	},
	'incline-barbell-bench': {
		name: 'Barbell incline bench press',
		idea: 'Like the bench press, but on an incline bench. The upper chest does most of the work.',
		short: 'The classic for the upper chest.',
		equipment: 'Barbell, incline bench with rack',
		focus: ['Bench at 30–45°.', 'Bar to the upper chest.'],
		steps: [
			'Incline bench at 30–45°, lie under the bar.',
			'Grip a little wider than shoulder-width, shoulder blades together.',
			'Lower the bar to the upper chest below the collarbone.',
			'Press up until the arms are almost straight.'
		],
		feel: 'Upper chest, front shoulder.',
		mistakes: [{ wrong: 'The butt lifts off the bench.', fix: 'Feet firm, butt stays down.' }],
		stop: 'Pain in the shoulder.'
	},
	'close-grip-bench': {
		name: 'Close-grip bench press',
		idea: 'Bench press with a shoulder-width grip, elbows brushing the body. The triceps takes over most of the work.',
		short: 'Heavy compound exercise for the triceps.',
		equipment: 'Barbell, flat bench',
		focus: ['Grip shoulder-width, not narrower.', 'Elbows close to the body.'],
		steps: [
			'Lie on your back under the bar, grip shoulder-width.',
			'Shoulder blades together.',
			'Lower the bar to the lower chest, elbows close.',
			'Press up powerfully.'
		],
		feel: 'Triceps, chest.',
		mistakes: [{ wrong: 'Grip too narrow, the wrist bends.', fix: 'Grip shoulder-width, wrist straight.' }],
		stop: 'Pain in the wrist or elbow.'
	},
	'db-fly': {
		name: 'Dumbbell fly',
		idea: 'On the bench, open your arms wide with slightly bent elbows and bring them back together over your chest. The classic chest stretch with weight.',
		short: 'Chest isolated with a big stretch.',
		equipment: 'Dumbbells, flat bench',
		focus: ['Elbows slightly bent and fixed.', 'Only as deep as the shoulder is free.'],
		steps: [
			'Lie on your back on the bench, dumbbells above the chest, palms facing each other.',
			'Bend the elbows slightly.',
			'Lower the arms out to the sides in an arc until the chest is stretched.',
			'Back over the chest along the same arc.'
		],
		feel: 'Chest.',
		mistakes: [
			{ wrong: 'Too heavy, it turns into a press.', fix: 'Lighter, the elbow angle stays the same.' }
		],
		stop: 'Pain at the front of the shoulder.'
	},
	'barbell-squat': {
		name: 'Barbell back squat',
		idea: 'Barbell on your upper back, squat deep. The king of exercises for legs and core.',
		short: 'The classic for the whole legs.',
		equipment: 'Barbell, rack',
		focus: ['Brace as if for a punch.', 'Knees out over the toes.'],
		steps: [
			'Place the bar in the rack on your upper traps, hands a little wider than shoulder-width.',
			'Unrack, two steps back, feet shoulder-width, toes slightly out.',
			'Breathe in, brace, hips back and down, as deep as the back stays straight.',
			'Press up through the whole foot.'
		],
		feel: 'Thighs, glutes, core.',
		mistakes: [
			{ wrong: 'Knees cave in.', fix: 'Actively push the knees out.' },
			{ wrong: 'The back rounds at the bottom.', fix: 'Only as deep as it stays straight.' }
		],
		stop: 'Pain in the knee or back.'
	},
	'front-squat': {
		name: 'Front squat',
		idea: 'The bar rests on the front of your shoulders and the torso stays upright. More front thigh, less back.',
		short: 'Squat focused on the front thighs.',
		equipment: 'Barbell, rack',
		focus: ['Elbows high.', 'Stay upright.'],
		steps: [
			'Rest the bar on the front of your shoulders, fingers loose under the bar or arms crossed.',
			'Elbows high and forward.',
			'Sink upright into a deep squat.',
			'Press up, elbows stay high.'
		],
		feel: 'Front thighs, core.',
		mistakes: [{ wrong: 'Elbows drop and the bar rolls.', fix: 'Actively keep the elbows high.' }],
		stop: 'Pain in the wrist: use crossed arms.'
	},
	deadlift: {
		name: 'Deadlift',
		idea: 'Lift the barbell off the floor until you stand tall. The basic exercise for the whole back of the body.',
		short: 'The classic for strength from head to toe.',
		equipment: 'Barbell',
		focus: ['Back straight, bar close to the body.', 'Push the floor away.'],
		steps: [
			'Feet hip-width, bar over the middle of the foot.',
			'Hips back, grip just outside the legs, back straight.',
			'Chest out, brace, push the bar off the floor, it slides up along the legs.',
			'Stand tall at the top, glutes tight, set it down under control.'
		],
		feel: 'Glutes, hamstrings, back.',
		mistakes: [
			{ wrong: 'The back rounds.', fix: 'Less weight, chest out.' },
			{ wrong: 'Bar far in front of the body.', fix: 'The bar drags along the legs.' }
		],
		stop: 'Sharp pain in the back.'
	},
	'barbell-rdl': {
		name: 'Barbell Romanian deadlift',
		idea: 'From standing, push your hips back and the bar slides to below your knees. A heavy stretch for the back of the thighs.',
		short: 'Barbell version for hamstrings and glutes.',
		equipment: 'Barbell',
		focus: ['Knees almost still.', 'Bar against the leg.'],
		steps: [
			'Hold the bar in front of the thighs, feet hip-width.',
			'Bend the knees slightly.',
			'Push the hips back, the bar slides down along the legs.',
			'At a clear stretch in the back of the legs come back up, glutes tight.'
		],
		feel: 'Back of the thighs, glutes.',
		mistakes: [{ wrong: 'The back rounds.', fix: 'Only as deep as it stays straight.' }],
		stop: 'Sharp pain in the back.'
	},
	'good-morning': {
		name: 'Good morning',
		idea: 'Bar on your back, bow forward with a straight back as if saying good morning. Posterior chain and back.',
		short: 'A classic for hamstrings and spinal erectors.',
		equipment: 'Barbell',
		focus: ['Light weight.', 'The back stays straight.'],
		steps: [
			'Light bar on the upper back.',
			'Knees slightly bent.',
			'Push the hips back and tip the torso forward.',
			'Until just before horizontal, then come back up.'
		],
		feel: 'Back of the thighs, lower back.',
		mistakes: [{ wrong: 'Too heavy.', fix: 'Start light, it is a stretching exercise.' }],
		stop: 'Sharp pain in the back.'
	},
	'walking-lunge': {
		name: 'Walking lunge',
		idea: 'Walk through the room with big lunges. Legs, glutes and balance at once.',
		short: 'A classic for the legs, good even without weight.',
		equipment: 'Dumbbells optional',
		focus: ['Back knee almost on the floor.', 'Torso upright.'],
		steps: [
			'Stand tall, dumbbells at your sides or no weight.',
			'Big step forward, bend both knees.',
			'Back knee to just above the floor.',
			'Go straight into the next step with the back leg.'
		],
		feel: 'Thighs, glutes.',
		mistakes: [{ wrong: 'Small steps, knee far forward.', fix: 'Bigger step.' }],
		stop: 'Pain in the knee.'
	},
	'barbell-row': {
		name: 'Bent-over barbell row',
		idea: 'Bent forward, pull the barbell to your belly. The classic for a wide, thick back.',
		short: 'Heavy standing row.',
		equipment: 'Barbell',
		focus: ['Back flat, about 45°.', 'Bar to the navel.'],
		steps: [
			'Grip the bar shoulder-width, hips back, torso bent forward about 45°.',
			'Back straight, knees slightly bent.',
			'Pull the bar to the navel, shoulder blades together.',
			'Lower under control.'
		],
		feel: 'Mid and wide back.',
		mistakes: [{ wrong: 'Swinging with the torso.', fix: 'The torso stays still.' }],
		stop: 'Pain in the lower back.'
	},
	pullup: {
		name: 'Pull-up',
		idea: 'Hang from the bar and pull your chin over it. The benchmark for upper body strength.',
		short: 'Free pull-up, the goal after the machine version.',
		equipment: 'Pull-up bar',
		focus: ['First shoulders down, then pull.', 'Fully long at the bottom.'],
		steps: [
			'Grab the bar overhand slightly wider than shoulder-width.',
			'Pull the shoulders down.',
			'Pull your chest to the bar until the chin is over it.',
			'Lower all the way under control.'
		],
		feel: 'Wide back, biceps.',
		mistakes: [{ wrong: 'Swinging the legs.', fix: 'Hang still, abs tight.' }],
		stop: 'Pain in the elbow or middle finger.'
	},
	'chin-up': {
		name: 'Chin-up',
		idea: 'A pull-up with your palms facing you. The biceps helps more, usually a bit easier than the normal pull-up.',
		short: 'Pull-up variation with lots of biceps.',
		equipment: 'Pull-up bar',
		focus: ['Elbows to the hips.', 'Fully long at the bottom.'],
		steps: [
			'Grab the bar underhand shoulder-width.',
			'Pull the shoulders down.',
			'Pull your chin over the bar.',
			'Lower slowly.'
		],
		feel: 'Wide back, biceps.',
		mistakes: [{ wrong: 'Half reps.', fix: 'All the way down, all the way up.' }],
		stop: 'Pulling on the inside of the elbow.'
	},
	'overhead-press': {
		name: 'Standing overhead press',
		idea: 'Standing, press the barbell from your shoulders overhead. A classic for strong shoulders and a stable core.',
		short: 'Free overhead pressing.',
		equipment: 'Barbell',
		focus: ['Glutes and abs tight.', 'Push your head through after the press.'],
		steps: [
			'Bar on the shoulders in front of the neck, grip shoulder-width.',
			'Glutes and abs tight.',
			'Press the bar straight up, head slightly back, then through.',
			'Back to the shoulders under control.'
		],
		feel: 'Shoulders, triceps, core.',
		mistakes: [{ wrong: 'Arched back.', fix: 'Glutes tighter, ribs down.' }],
		stop: 'Pain in the shoulder or elbow.'
	},
	'db-shoulder-press': {
		name: 'Dumbbell shoulder press',
		idea: 'Seated, press two dumbbells overhead. Each side works on its own.',
		short: 'Classic shoulder press, gentler than with the bar.',
		equipment: 'Dumbbells, bench with backrest',
		focus: ['Back against the pad.', 'Down to ear height.'],
		steps: [
			'Sit upright on a bench with a backrest, dumbbells at shoulder height.',
			'Palms forward or slightly facing each other.',
			'Press the dumbbells overhead.',
			'Lower slowly to ear height.'
		],
		feel: 'Shoulders, triceps.',
		mistakes: [{ wrong: 'Arched back.', fix: 'Back against the pad.' }],
		stop: 'Pain in the shoulder.'
	},
	'barbell-curl': {
		name: 'Barbell curl',
		idea: 'Standing, curl the bar to your shoulders. The best-known biceps classic.',
		short: 'The classic for the biceps. Gentler on the elbow with an EZ bar.',
		equipment: 'Barbell or EZ bar',
		focus: ['Elbows at your sides.', 'No swinging.'],
		steps: [
			'Bar shoulder-width underhand, ideally an EZ bar.',
			'Elbows at your sides.',
			'Curl the bar to the shoulders.',
			'Lower in 3 s.'
		],
		feel: 'Biceps.',
		mistakes: [{ wrong: 'Swinging with the back.', fix: 'Lighter, torso still.' }],
		stop: 'Pulling on the inside of the elbow.'
	},
	'preacher-curl': {
		name: 'Preacher curl',
		idea: 'Your upper arms rest on the angled pad and you only bend the forearms. No cheating possible.',
		short: 'Isolated biceps on the preacher bench.',
		equipment: 'Preacher bench, EZ bar',
		focus: ["Don't lock out fully at the bottom.", 'Slowly down.'],
		steps: [
			'Sit at the preacher bench, armpits on the pad.',
			'EZ bar underhand.',
			'Curl to the shoulders.',
			'Lower almost all the way in 3 s.'
		],
		feel: 'Biceps.',
		mistakes: [{ wrong: 'Snapping straight at the bottom.', fix: 'Turn around just before straight.' }],
		stop: 'Pulling on the inside of the elbow.'
	},
	'concentration-curl': {
		name: 'Concentration curl',
		idea: 'Seated, elbow against your inner thigh, curl a dumbbell up. Full focus on one arm.',
		short: 'Single-arm biceps classic.',
		equipment: 'Dumbbell, bench',
		focus: ['The upper arm stays against the leg.', 'Hold 1 s at the top.'],
		steps: [
			'Sit on a bench, legs wide.',
			'Elbow against the inside of the thigh.',
			'Curl the dumbbell to the shoulder, hold 1 s.',
			'Lower slowly. Switch sides.'
		],
		feel: 'Biceps.',
		mistakes: [{ wrong: 'The torso helps.', fix: 'Only the forearm moves.' }],
		stop: 'Pulling at the elbow.'
	},
	'skull-crusher': {
		name: 'Skull crusher',
		idea: 'On your back, lower the EZ bar from above to just behind your forehead and extend. The classic for the triceps.',
		short: 'Triceps with the EZ bar.',
		equipment: 'EZ bar, flat bench',
		focus: ['Upper arms stay still.', 'Start light.'],
		steps: [
			'Lie on your back on the bench, EZ bar with a narrow grip above the chest.',
			'Tilt the upper arms slightly towards the head.',
			'Lower the bar to just behind the forehead, only bend the elbows.',
			'Extend back up.'
		],
		feel: 'Triceps.',
		mistakes: [{ wrong: 'Elbows flare apart.', fix: 'Elbows point up.' }],
		stop: 'Pain in the elbow.'
	},
	'bench-dips': {
		name: 'Bench dips',
		idea: 'Hands behind you on a bench, legs in front, lower your body. Triceps without equipment.',
		short: 'A classic for home. Mind the shoulder.',
		equipment: 'Bench or chair',
		focus: ['Back close to the bench.', 'Only until the upper arm is horizontal.'],
		steps: [
			'Hands shoulder-width behind you on a bench, fingers forward.',
			'Legs in front of you, knees bent (easier) or straight.',
			'Lower slowly until the upper arms are horizontal.',
			'Press up.'
		],
		feel: 'Triceps.',
		mistakes: [{ wrong: 'Too deep, the shoulder pulls.', fix: 'Only until the upper arm is horizontal.' }],
		stop: 'Pain at the front of the shoulder or in the wrist.'
	},
	'db-wrist-curl': {
		name: 'Wrist curl',
		idea: 'Forearm on the bench, only the wrist curls the dumbbell up. The classic forearm builder.',
		short: 'Forearm flexors, important for grip and elbow.',
		equipment: 'Dumbbell, bench',
		focus: ['Light weight.', 'Full range.'],
		steps: [
			'Forearm on the bench or your thigh, palm up, hand over the edge.',
			'Dumbbell loosely in the fingers.',
			'Curl the wrist up.',
			'Lower slowly.'
		],
		feel: 'Inner forearm.',
		mistakes: [{ wrong: 'The forearm lifts along.', fix: 'The forearm stays down.' }],
		stop: 'Pain in the wrist.'
	},
	plank: {
		name: 'Forearm plank',
		idea: 'Support yourself on your forearms, body straight like a plank. The classic for a stable core.',
		short: 'Static core tension, gentle on the wrist.',
		equipment: 'Mat',
		focus: ['Glutes tight, ribs down.', 'Better shorter and perfect.'],
		steps: [
			'Forearms under the shoulders, hands relaxed.',
			'Legs straight back, on your toes.',
			'Body straight from head to heel, glutes and abs tight.',
			'Hold and breathe calmly.'
		],
		feel: 'Whole core.',
		mistakes: [{ wrong: 'Hips sag.', fix: 'Glutes tighter or go on your knees.' }],
		stop: 'Pain in the lower back.'
	},
	'hanging-leg-raise': {
		name: 'Hanging leg raise',
		idea: 'Hang from the bar and raise your straight legs. Harder than knee raises, the lower abs burn.',
		short: 'A classic for the lower abs.',
		equipment: 'Pull-up bar',
		focus: ['Curl the pelvis up.', "Don't swing."],
		steps: [
			'Hang from the bar, shoulders active.',
			'Legs straight, abs tight.',
			'Raise the legs to at least horizontal, the pelvis curls up.',
			'Lower slowly.'
		],
		feel: 'Lower abs, hip flexors.',
		mistakes: [{ wrong: 'Swinging.', fix: 'Slowly, pause briefly at the bottom.' }],
		stop: 'Pain in the middle finger: use straps.'
	},
	'lying-leg-raise': {
		name: 'Lying leg raise',
		idea: 'On your back, raise your straight legs and lower them slowly. Lower abs without equipment.',
		short: 'A classic for the lower abs.',
		equipment: 'Mat or bench',
		focus: ['Lower back stays on the floor.', 'Slowly down.'],
		steps: [
			'Lie on your back, hands under your butt or at your sides.',
			'Legs straight.',
			'Raise the legs to vertical.',
			'Lower in 3 s to just above the floor.'
		],
		feel: 'Lower abs.',
		mistakes: [{ wrong: 'The back lifts off.', fix: 'Bend the knees slightly or shorten the range.' }],
		stop: 'Pain in the lower back.'
	},
	'russian-twist': {
		name: 'Russian twist',
		idea: 'Seated and leaning back, rotate your torso from side to side. A classic for the obliques.',
		short: 'Rotation for the side abs.',
		equipment: 'Mat, plate optional',
		focus: ['The chest turns, not just the arms.', 'Back straight.'],
		steps: [
			'Sit down, knees bent, lean the torso back slightly.',
			'Hands in front of the chest, optionally with a plate.',
			'Turn the torso to the right, then to the left.',
			'Feet on the floor (easier) or lifted (harder).'
		],
		feel: 'Obliques.',
		mistakes: [{ wrong: 'Round back.', fix: 'Chest out, lean back less.' }],
		stop: 'Pain in the lower back.'
	},
	'mountain-climber': {
		name: 'Mountain climber',
		idea: 'In push-up position, alternately pull your knees to your chest as if climbing. Core and heart rate.',
		short: 'A classic for core and conditioning.',
		equipment: 'None',
		focus: ['Hips stay down.', 'Hands under the shoulders.'],
		steps: [
			'Push-up position, hands under the shoulders, ideally on fists.',
			'Pull one knee to the chest.',
			'Switch quickly, as if running.',
			'Steady rhythm until the time is up.'
		],
		feel: 'Abs, hip flexors, heart rate.',
		mistakes: [{ wrong: 'Butt high in the air.', fix: 'Hips down, body straight.' }],
		stop: 'Pain in the wrist: go on your fists.'
	},
	'box-jump': {
		name: 'Box jump',
		idea: 'From standing, jump explosively onto a box and land softly. Explosive power like in a sprint.',
		short: 'A classic for jumping power.',
		equipment: 'Sturdy box',
		focus: ['Land softly and quietly.', "Step down, don't jump down."],
		steps: [
			'Stand in front of a sturdy box, feet hip-width.',
			'Arms back, a short dip in the knees.',
			'Take off explosively, arms swing forward.',
			'Land softly on the box, stand up, step down.'
		],
		feel: 'Thighs, glutes, calves.',
		mistakes: [{ wrong: 'Box too high.', fix: 'Start low, the landing is what counts.' }],
		stop: 'Pain in the knee or ankle.'
	}
};
