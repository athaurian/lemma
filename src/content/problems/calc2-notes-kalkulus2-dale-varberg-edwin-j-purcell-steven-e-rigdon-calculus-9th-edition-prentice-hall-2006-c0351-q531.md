---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q531
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 77
question_label: '77'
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

77. Without using calculus, find a formula for the area of the shaded region in Figure 10 in terms of $a$ and $b$. Note that the center of the larger circle is on the rim of the smaller.

Figure description: two overlapping circles. The smaller circle has radius $a$, and the larger circle has radius $b$ with its center on the rim of the smaller one. The shaded region is the part of the larger circle that lies outside the smaller circle.

## Hint

The shaded area is the area of the larger circle minus the area of the lens common to both circles. Cut the lens into two circular segments along the chord through the intersection points, and find each segment as a sector minus a triangle.

## Solution

Let $O$ be the center of the larger circle (radius $b$) and $A$ the center of the smaller circle (radius $a$). Since $O$ lies on the smaller circle, $OA = a$. The shaded region is the larger circle with the lens common to both circles removed, so
$$A_{\text{shaded}} = \pi b^2 - A_{\text{lens}}.$$

Let $P$ and $Q$ be the two intersection points of the circles. In triangle $OAP$ the sides are $OA = a$, $OP = b$, $AP = a$. Let $\alpha = \angle AOP$ and $\beta = \angle OAP$. By the law of cosines,
$$\cos\alpha = \frac{OA^2+OP^2-AP^2}{2\cdot OA\cdot OP} = \frac{a^2+b^2-a^2}{2ab} = \frac{b}{2a},$$
$$\cos\beta = \frac{OA^2+AP^2-OP^2}{2\cdot OA\cdot AP} = \frac{a^2+a^2-b^2}{2a^2} = 1-\frac{b^2}{2a^2}.$$
The lens consists of the circular segment of the larger circle cut off by chord $PQ$ plus the segment of the smaller circle cut off by the same chord. The first segment is the sector of angle $2\alpha$ minus triangle $OPQ$, and the second is the sector of angle $2\beta$ minus triangle $APQ$:
$$A_{\text{lens}} = \left(\frac{2\alpha}{2\pi}\pi b^2 - \frac{1}{2}b^2\sin 2\alpha\right) + \left(\frac{2\beta}{2\pi}\pi a^2 - \frac{1}{2}a^2\sin 2\beta\right).$$
Using $\sin 2\alpha = 2\sin\alpha\cos\alpha$ with $\sin\alpha = \frac{\sqrt{4a^2-b^2}}{2a}$ and $\cos\alpha = \frac{b}{2a}$, and $\sin 2\beta = 2\sin\beta\cos\beta$ with $\sin\beta = \frac{b\sqrt{4a^2-b^2}}{2a^2}$ and $\cos\beta = 1-\frac{b^2}{2a^2}$, the triangle terms combine to
$$\frac{1}{2}b^2\sin 2\alpha + \frac{1}{2}a^2\sin 2\beta = \frac{1}{2}b\sqrt{4a^2-b^2}.$$
Hence
$$A_{\text{lens}} = b^2\cos^{-1}\left(\frac{b}{2a}\right) + a^2\cos^{-1}\left(1-\frac{b^2}{2a^2}\right) - \frac{1}{2}b\sqrt{4a^2-b^2},$$
and therefore
$$A_{\text{shaded}} = \pi b^2 - b^2\cos^{-1}\left(\frac{b}{2a}\right) - a^2\cos^{-1}\left(1-\frac{b^2}{2a^2}\right) + \frac{1}{2}b\sqrt{4a^2-b^2}.$$
