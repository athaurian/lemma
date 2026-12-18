---
id: "dm1-notes-mcs-mit-c0713-q32"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 56
question_label: "Problem 15.56"
points: null
language: "en"
topics:
  - "sets"
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q32.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 727-728 / book pp. 719-720)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.56.

Twenty people work at CantorCorp, a small, unsuccessful start-up. A single six-person committee is to be formed. (It will be charged with the sole task of working to prove the Continuum Hypothesis.) Employees appointed to serve on the committee join as equals - they do not get assigned distinct roles or ranks.

(a) Let $D$ denote the set of all possible committees. Find $|D|$.

(b) Two of the workers, Aleph and Beth, will be unhappy if they are to serve together. Let $P$ denote the set of all possible committees on which Aleph and Beth would serve together. Find $|P|$.

(c) Beth will also be unhappy if she has to serve with both Ferdinand and Georg. Let $Q$ denote the set of all possible committees on which Beth, Ferdinand, and Georg would all serve together. Find $|Q|$.

(d) Find $|P \cap Q|$.

(e) Let $S$ denote the set of all possible committees on which there is at least one unhappy employee. Express $S$ in terms of $P$ and $Q$ only.

(f) Find $|S|$.

(g) If we want to form a committee with no unhappy employees, how many choices do we have to choose from?

(h) Suddenly, we realize that it would be better to have two six-person committees instead of one. (One committee would work on proving the Continuum Hypothesis, while the other would work to disprove it!) Each employee can serve on at most one committee. How many ways are there to form such a pair of committees, if employee happiness is not taken into consideration?

## Hint

Committees are 6-element subsets of the 20 employees. For (d) note that a committee in $P\cap Q$ must contain Aleph, Beth, Ferdinand and Georg. For (e) the unhappy-employee committees are exactly those in $P$ or in $Q$.

## Solution

(a) $|D| = \binom{20}{6} = \boxed{38{,}760}$.

(b) If Aleph and Beth serve together, 4 of the remaining 18 people fill the other seats: $|P| = \binom{18}{4} = \boxed{3{,}060}$.

(c) If Beth, Ferdinand and Georg serve together, 3 of the remaining 17 fill the other seats: $|Q| = \binom{17}{3} = \boxed{680}$.

(d) $P\cap Q$ consists of committees containing Aleph, Beth, Ferdinand and Georg, so 2 more are chosen from the other 16: $|P\cap Q| = \binom{16}{2} = \boxed{120}$.

(e) A committee has an unhappy employee exactly when it is in $P$ (Aleph and Beth together) or in $Q$ (Beth with Ferdinand and Georg), so $S = \boxed{P \cup Q}$.

(f) $|S| = |P| + |Q| - |P\cap Q| = 3060 + 680 - 120 = \boxed{3{,}620}$.

(g) The committees with no unhappy employee number $|D| - |S| = 38{,}760 - 3{,}620 = \boxed{35{,}140}$.

(h) Choose the 6 members of the proving committee and then 6 of the remaining 14 for the disproving committee:

$$\binom{20}{6}\binom{14}{6} = 38{,}760 \cdot 3{,}003 = \boxed{116{,}396{,}280}.$$
