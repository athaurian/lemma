---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q385
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 19
question_label: '19'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q385.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$R(z) = z|z|$$

## Hint

Split at the origin: $R(z) = z^2$ for $z \ge 0$ and $R(z) = -z^2$ for $z < 0$. The function is odd, so analyze one side and reflect through the origin.

## Solution

The domain is $(-\infty,\infty)$ and
$$R(z) = \begin{cases} z^2, & z \ge 0 \\ -z^2, & z < 0 \end{cases}$$
$R$ is odd, $R(-z) = -R(z)$, so the graph is symmetric about the origin; $R(0) = 0$ is the only intercept.

$$R'(z) = 2|z| = \begin{cases} 2z, & z > 0 \\ -2z, & z < 0 \end{cases}$$
(and $R'(0) = 0$). Since $R' \ge 0$, $R$ is increasing on $(-\infty,\infty)$; there are no extrema.

$$R''(z) = \begin{cases} 2, & z > 0 \\ -2, & z < 0 \end{cases}$$
so the graph is concave down for $z < 0$ and concave up for $z > 0$. The concavity changes at $z = 0$, so $(0,0)$ is an inflection point.

Sketch: for $z<0$ the curve is an upside-down parabola half falling into the origin; for $z>0$ it is a parabola half rising out of the origin. Together they form an S lying on its side, symmetric about the origin.

$$\boxed{\text{increasing everywhere, no extrema, inflection } (0,0), \text{ concave down } z<0, \text{ concave up } z>0}$$
