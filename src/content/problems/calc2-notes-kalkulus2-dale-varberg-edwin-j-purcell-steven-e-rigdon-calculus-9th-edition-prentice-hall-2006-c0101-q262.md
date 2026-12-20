---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q262
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 62
question_label: '62'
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
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 115 / book p. 106)"
references:
- kind: figure
  label: "Figure 14"
  source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
  page: 107
  excerpt: "Passengers board an elevator at the ground floor (i.e., the zeroth floor) and take it to the seventh floor, which is 84 feet above the ground floor. The elevator's position $s$ as a function of time $t$ (measured in seconds) is shown in Figure 14."
has_diagram: false
---

## Problem

Figure 14 in Section 2.1 shows the position $s$ of an elevator as a function of time $t$. At what points does the derivative exist? Sketch the derivative of $s$.

## Hint

The position graph is made of straight pieces and flat stops, so its derivative is a velocity that is constant on each piece and zero during each stop.

## Solution

In Figure 14 the position $s$ is a piecewise linear function of $t$: the elevator moves upward in stages separated by pauses, and finally rests at $s = 84$ feet. On each slanted piece $s$ is linear and $s'$ equals the constant velocity, which is the slope of that piece. On each horizontal piece $s'$ equals $0$. At each corner, where the elevator starts or stops, the velocity jumps between $0$ and a positive value, and the left and right derivatives differ, which means $s'$ does not exist at those times.

For example, the long climb covers about $48$ feet in about $35$ seconds, giving a velocity of about $1.4$ feet per second. The sketch of $s'$ is a step function: horizontal segments at the positive velocities, dropping to the $t$-axis during each stop, with open gaps at the corner times.
