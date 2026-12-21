---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.2, Exercise Set 10.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es102"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 553 / book p. 539)"
rubric_files: []
has_diagram: false
---

## Problem

The following two problems are from "The Nine Chapters of the Mathematical Art." Solve them using the array technique described in Example 3.

(a) Five oxen and two sheep are worth 10 units and two oxen and five sheep are worth 8 units. What is the value of each ox and sheep?

(b) There are three kinds of corn. The grains contained in two, three, and four bundles, respectively, of these three classes of corn, are not sufficient to make a whole measure. However, if we added to them one bundle of the second, third, and first classes, respectively, then the grains would become on full measure in each case. How many measures of grain does each bundle of the different classes contain?

## Hint

For (a) write one equation per statement. For (b) let $x_1, x_2, x_3$ be the measures in one bundle of each class and translate "two bundles plus one bundle of the next class make a full measure" cyclically.

## Solution

(a) Let an ox be worth $x$ units and a sheep $y$ units. The statements give
$$\begin{aligned} 5x + 2y &= 10, \\ 2x + 5y &= 8. \end{aligned}$$
The array technique is Gaussian elimination on the augmented array. Subtracting twice the second row from five times the first, or simply eliminating $x$, gives
$$21y = 20, \qquad y = \frac{20}{21},$$
and then $x = (10 - 2y)/5 = \frac{34}{21}$. Thus an ox is worth $\frac{34}{21} \approx 1.62$ units and a sheep $\frac{20}{21} \approx 0.95$ units.

(b) Let $x_1, x_2, x_3$ be the measures contained in one bundle of the first, second, and third class. The problem says that two bundles of the first class plus one of the second make a full measure, three of the second plus one of the third make a full measure, and four of the third plus one of the first make a full measure:
$$\begin{aligned} 2x_1 + x_2 &= 1, \\ 3x_2 + x_3 &= 1, \\ x_1 + 4x_3 &= 1. \end{aligned}$$
Eliminating upward and downward in the array gives
$$25x_1 = 9,$$
so $x_1 = \frac{9}{25}$, $x_2 = 1 - \frac{18}{25} = \frac{7}{25}$, and $x_3 = 1 - \frac{21}{25} = \frac{4}{25}$. The bundles contain $\frac{9}{25}$, $\frac{7}{25}$, and $\frac{4}{25}$ of a measure, respectively.
