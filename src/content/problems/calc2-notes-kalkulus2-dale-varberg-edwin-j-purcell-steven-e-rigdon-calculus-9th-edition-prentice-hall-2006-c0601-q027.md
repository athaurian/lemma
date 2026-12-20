---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q027"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps116"
question_number: 27
question_label: "11.6 Exercise 27"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q027.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 601 / book p. 592)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the curve

$$\mathbf{r}(t) = 2t\,\mathbf{i} + \sqrt{7t}\,\mathbf{j} + \sqrt{9-7t-4t^2}\,\mathbf{k}, \qquad 0 \le t \le \tfrac{1}{2}.$$

(a) Show that the curve lies on a sphere centered at the origin.

(b) Where does the tangent line at $t = \tfrac{1}{4}$ intersect the $xz$-plane?

## Hint

For (a) compute $x^2+y^2+z^2$. For (b) write the tangent line as $\mathbf{r}(t_0) + s\,\mathbf{r}'(t_0)$ and set the $y$-coordinate to zero.

## Solution

(a) The coordinates are $x = 2t$, $y = \sqrt{7t}$, $z = \sqrt{9-7t-4t^2}$, so

$$x^2+y^2+z^2 = 4t^2 + 7t + 9 - 7t - 4t^2 = 9.$$

Thus the curve lies on the sphere $x^2+y^2+z^2 = 9$ centered at the origin.

(b) At $t = \tfrac{1}{4}$,

$$\mathbf{r} = \tfrac{1}{2}\,\mathbf{i} + \tfrac{\sqrt{7}}{2}\,\mathbf{j} + \sqrt{7}\,\mathbf{k},$$

and

$$\mathbf{r}'(t) = 2\,\mathbf{i} + \frac{7}{2\sqrt{7t}}\,\mathbf{j} - \frac{7+8t}{2\sqrt{9-7t-4t^2}}\,\mathbf{k},$$

so $\mathbf{r}'\left(\tfrac{1}{4}\right) = 2\,\mathbf{i} + \sqrt{7}\,\mathbf{j} - \frac{9}{2\sqrt{7}}\,\mathbf{k}$. The tangent line is $\mathbf{r} + s\,\mathbf{r}'$. The $y$-coordinate is $\tfrac{\sqrt{7}}{2} + s\sqrt{7}$, which vanishes at $s = -\tfrac{1}{2}$. There

$$x = \tfrac{1}{2} - 1 = -\tfrac{1}{2}, \qquad z = \sqrt{7} + \tfrac{9}{4\sqrt{7}},$$

so the intersection is

$$\left(-\tfrac{1}{2},\,0,\,\sqrt{7}+\tfrac{9}{4\sqrt{7}}\right) = \left(-\tfrac{1}{2},\,0,\,\tfrac{37}{4\sqrt{7}}\right).$$
