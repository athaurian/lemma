---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q243
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 49
question_label: '49'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 170 / book p. 161)
has_diagram: false
---

## Problem

Translate each of the following into the language of derivatives of distance with respect to time. For each part, sketch a plot of the car's position $s$ against time $t$, and indicate the concavity.

(a) The speed of the car is proportional to the distance it has traveled.

(b) The car is speeding up.

(c) I didn't say the car was slowing down; I said its rate of increase in speed was slowing down.

(d) The car's speed is increasing 10 miles per hour every minute.

(e) The car is slowing very gently to a stop.

(f) The car always travels the same distance in equal time intervals.

## Hint

Position is $s$, velocity is $s'$, acceleration is $s''$. "Speeding up" means $s''$ and $s'$ have the same sign; "rate of increase of speed slowing" refers to $s'''$.

## Solution

Throughout, $s = s(t)$ is the position, $s'$ the velocity, and $s''$ the acceleration.

**(a)** Speed proportional to distance: $s'(t) = k\,s(t)$ with $k > 0$. Then $s'' = k\,s' = k^2 s > 0$, so the graph of $s$ is concave up (it grows exponentially). Sketch: an upward-bending increasing curve.

**(b)** Speeding up means the speed $|s'|$ increases, i.e. $s'$ and $s''$ have the same sign. For a car moving forward ($s' > 0$): $s'' > 0$. Sketch: $s$ increasing and concave up.

**(c)** The speed is still increasing ($s'' > 0$ when $s' > 0$), but its rate of increase is itself decreasing: $s''' < 0$. So $s' > 0$, $s'' > 0$, $s''' < 0$. Sketch: $s$ increasing and concave up, but the upward bend relaxes as time goes on (the slope grows more and more slowly).

**(d)** Constant acceleration: $s'' = 10$ miles per hour per minute ($> 0$, constant). Sketch: a parabola opening upward, $s$ concave up everywhere.

**(e)** Slowing down while still moving forward: $s' > 0$ and $s'' < 0$, with $s'$ decreasing to $0$. Sketch: $s$ increasing but flattening out, concave down.

**(f)** Equal distances in equal times means constant velocity: $s' = c$ (constant), so $s'' = 0$. Sketch: a straight line; the graph has no concavity (it is neither concave up nor concave down).
