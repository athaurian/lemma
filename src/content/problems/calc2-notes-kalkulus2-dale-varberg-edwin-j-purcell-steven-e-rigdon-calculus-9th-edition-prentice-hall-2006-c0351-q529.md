---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q529
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 75
question_label: '75'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 382 / book p. 373)
has_diagram: false
---
## Problem

75. By repeated use of the addition formula
$$\tan(x+y) = (\tan x + \tan y)/(1 - \tan x\tan y)$$
show that
$$\frac{\pi}{4} = 3\tan^{-1}\left(\frac{1}{4}\right) + \tan^{-1}\left(\frac{5}{99}\right).$$

## Hint

First compute $\tan(2u)$ and $\tan(3u)$ for $u = \tan^{-1}\frac{1}{4}$, then add $\tan^{-1}\frac{5}{99}$ with the addition formula again.

## Solution

Let $u = \tan^{-1}\frac{1}{4}$, so $\tan u = \frac{1}{4}$. Applying the addition formula to $u + u$,
$$\tan 2u = \frac{\frac{1}{4}+\frac{1}{4}}{1-\frac{1}{4}\cdot\frac{1}{4}} = \frac{\frac{1}{2}}{\frac{15}{16}} = \frac{8}{15}.$$
Applying it once more to $2u + u$,
$$\tan 3u = \frac{\tan 2u + \tan u}{1 - \tan 2u\tan u} = \frac{\frac{8}{15}+\frac{1}{4}}{1-\frac{8}{15}\cdot\frac{1}{4}} = \frac{\frac{32}{60}+\frac{15}{60}}{1-\frac{2}{15}} = \frac{\frac{47}{60}}{\frac{13}{15}} = \frac{47}{52}.$$
Now let $v = \tan^{-1}\frac{5}{99}$, so $\tan v = \frac{5}{99}$, and apply the formula to $3u + v$:
$$\tan(3u+v) = \frac{\frac{47}{52}+\frac{5}{99}}{1-\frac{47}{52}\cdot\frac{5}{99}} = \frac{\frac{47\cdot 99 + 5\cdot 52}{52\cdot 99}}{\frac{52\cdot 99 - 47\cdot 5}{52\cdot 99}} = \frac{4653+260}{5148-235} = \frac{4913}{4913} = 1.$$
Because $0 < 3u+v < 3\cdot\frac{1}{4}+\frac{5}{99} < \frac{\pi}{2}$ (using $\tan^{-1}t < t$ for $t>0$), $3u+v$ lies in the interval where the tangent is one-to-one and equals $\frac{\pi}{4}$. Hence
$$\frac{\pi}{4} = 3\tan^{-1}\left(\frac{1}{4}\right) + \tan^{-1}\left(\frac{5}{99}\right).$$
