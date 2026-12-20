---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q319
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 23
question_label: '23'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q319.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

At 7:00 A.M. one ship was 60 miles due east from a second ship. If the first ship sailed west at 20 miles per hour and the second ship sailed southeast at 30 miles per hour, when were they closest together?

## Hint

Place the second ship at the origin. Its position is $\left(\frac{30t}{\sqrt{2}}, -\frac{30t}{\sqrt{2}}\right)$ while the first is at $(60 - 20t, 0)$.

## Solution

Put the second ship at the origin at $t = 0$ (7:00 A.M.). Then the first ship is at $(60 - 20t, 0)$, and the second is at $\left(\frac{30t}{\sqrt{2}}, -\frac{30t}{\sqrt{2}}\right) = (15\sqrt{2}\,t, -15\sqrt{2}\,t)$ hours later. The squared distance is

$$D^{2}(t) = \left(60 - (20 + 15\sqrt{2})t\right)^{2} + (15\sqrt{2}\,t)^{2}.$$

With $u = 20 + 15\sqrt{2}$,

$$\frac{d}{dt}D^{2} = -2u(60 - ut) + 450t = 0 \implies t = \frac{60u}{u^{2} + 450}.$$

Since $u^{2} = 850 + 600\sqrt{2}$,

$$t = \frac{1200 + 900\sqrt{2}}{1300 + 600\sqrt{2}} = \frac{48 + 45\sqrt{2}}{97} \approx 1.15\ \text{hours}.$$

The second derivative is positive, so this is the minimum. They were closest together

$$\boxed{\text{about } 1.15 \text{ hours after 7:00 A.M., that is at about } 8{:}09\ \text{A.M.}}$$
