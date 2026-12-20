---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q530
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 76
question_label: '76'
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

76. Verify that
$$\frac{\pi}{4} = 4\tan^{-1}\left(\frac{1}{5}\right) - \tan^{-1}\left(\frac{1}{239}\right),$$
a result discovered by John Machin in 1706 and used by him to calculate the first 100 decimal places of $\pi$.

## Hint

Set $u = \tan^{-1}\frac{1}{5}$, double twice to get $\tan 4u$, then subtract $v = \tan^{-1}\frac{1}{239}$ with the addition formula.

## Solution

Let $u = \tan^{-1}\frac{1}{5}$, so $\tan u = \frac{1}{5}$. Then
$$\tan 2u = \frac{\frac{2}{5}}{1-\frac{1}{25}} = \frac{2}{5}\cdot\frac{25}{24} = \frac{5}{12},$$
and
$$\tan 4u = \frac{2\cdot\frac{5}{12}}{1-\left(\frac{5}{12}\right)^2} = \frac{\frac{5}{6}}{\frac{119}{144}} = \frac{5}{6}\cdot\frac{144}{119} = \frac{120}{119}.$$
Let $v = \tan^{-1}\frac{1}{239}$. Then
$$\tan(4u-v) = \frac{\frac{120}{119}-\frac{1}{239}}{1+\frac{120}{119}\cdot\frac{1}{239}} = \frac{\frac{120\cdot 239 - 119}{119\cdot 239}}{\frac{119\cdot 239 + 120}{119\cdot 239}} = \frac{28680-119}{28441+120} = \frac{28561}{28561} = 1.$$
Since $u = \tan^{-1}\frac{1}{5} < \frac{1}{5}$, we have $4u < \frac{4}{5} < \frac{\pi}{2}$, and $v < \frac{1}{239} < 4u$, so $4u-v \in \left(0, \frac{\pi}{2}\right)$. On that interval $\tan$ is one-to-one with $\tan\frac{\pi}{4} = 1$, hence
$$\frac{\pi}{4} = 4\tan^{-1}\left(\frac{1}{5}\right) - \tan^{-1}\left(\frac{1}{239}\right).$$
