---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q541
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 87
question_label: '87'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q541.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 382 / book p. 373)
has_diagram: false
---
## Problem

87. The lower edge of a wall hanging, 10 feet in height, is 2 feet above the observer's eye level. Find the ideal distance $b$ to stand from the wall for viewing the hanging; that is, find $b$ that maximizes the angle subtended at the viewer's eye. (See Problem 73.)

## Hint

The top and bottom of the hanging are $12$ ft and $2$ ft above eye level, so $\theta(b) = \tan^{-1}\frac{12}{b} - \tan^{-1}\frac{2}{b}$. Set $\theta'(b) = 0$.

## Solution

Measure heights from the observer's eye. The bottom of the hanging is $2$ ft above eye level and the top is $2+10 = 12$ ft above, so
$$\theta(b) = \tan^{-1}\left(\frac{12}{b}\right) - \tan^{-1}\left(\frac{2}{b}\right).$$
Differentiate:
$$\frac{d\theta}{db} = \frac{1}{1+\frac{144}{b^2}}\left(-\frac{12}{b^2}\right) - \frac{1}{1+\frac{4}{b^2}}\left(-\frac{2}{b^2}\right) = -\frac{12}{b^2+144} + \frac{2}{b^2+4}.$$
Setting this equal to zero,
$$\frac{2}{b^2+4} = \frac{12}{b^2+144} \implies 2(b^2+144) = 12(b^2+4) \implies 2b^2+288 = 12b^2+48 \implies b^2 = 24.$$
So $b = 2\sqrt{6} \approx 4.9$ ft. As $b \to 0^+$ and as $b \to \infty$ the angle $\theta(b) \to 0$, so the unique critical point is the maximum.
