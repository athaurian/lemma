---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q527
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 73
question_label: '73'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q527.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---
## Problem

73. A picture 5 feet in height is hung on a wall so that its bottom is 8 feet from the floor, as shown in Figure 9. A viewer with eye level at 5.4 feet stands $b$ feet from the wall. Express $\theta$, the vertical angle subtended by the picture at her eye, in terms of $b$, and then find $\theta$ if $b = 12.9$ feet.

Figure description: a wall on the left with a 5 ft picture whose bottom is 8 ft above the floor, a viewer's eye at 5.4 ft, horizontal distance $b$ from the wall, and $\theta$ the angle at the eye between the lines of sight to the bottom and the top of the picture.

## Hint

The bottom and top of the picture are $2.6$ ft and $7.6$ ft above eye level. Write $\theta$ as a difference of two inverse tangents, then combine them with the tangent subtraction formula.

## Solution

Relative to the viewer's eye, the bottom of the picture is $8 - 5.4 = 2.6$ ft above her and the top is $13 - 5.4 = 7.6$ ft above her. Hence
$$\theta = \tan^{-1}\left(\frac{7.6}{b}\right) - \tan^{-1}\left(\frac{2.6}{b}\right).$$
Using $\tan(\theta_2-\theta_1) = \frac{\tan\theta_2-\tan\theta_1}{1+\tan\theta_2\tan\theta_1}$,
$$\tan\theta = \frac{\frac{7.6}{b}-\frac{2.6}{b}}{1+\frac{7.6\cdot 2.6}{b^2}} = \frac{5b}{b^2+19.76},$$
so
$$\theta = \tan^{-1}\left(\frac{5b}{b^2+19.76}\right).$$
For $b = 12.9$:
$$\frac{5(12.9)}{12.9^2+19.76} = \frac{64.5}{166.41+19.76} = \frac{64.5}{186.17} \approx 0.34646,$$
and
$$\theta \approx \tan^{-1}(0.34646) \approx 0.3335 \text{ radians} \approx 19.11^{\circ}.$$
