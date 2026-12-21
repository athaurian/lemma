---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.6, Exercise Set 10.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es106"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "matrix-algebra"
proposed_topics:
  - "game-theory"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 592 / book p. 578)"
rubric_files: []
has_diagram: false
---

## Problem

8. Show that the entries of the optimal strategies $p^*$ and $q^*$ given in Theorem 10.6.2 are numbers strictly between zero and one.

## Hint

If a row minimum is also a column maximum there is a saddle point, so in a game that is not strictly determined the row minima lie in different columns and the column maxima in different rows. Use this to sign the numerators of the formulas.

## Solution

For the game not strictly determined, write
$$D = a_{11} + a_{22} - a_{12} - a_{21},$$
so that
$$p_1^* = \frac{a_{22} - a_{21}}{D}, \quad p_2^* = \frac{a_{11} - a_{12}}{D}, \quad q_1^* = \frac{a_{22} - a_{12}}{D}, \quad q_2^* = \frac{a_{11} - a_{21}}{D}.$$
First, $D \ne 0$. If $D = 0$, then $a_{11} - a_{12} = a_{21} - a_{22}$ and $a_{11} - a_{21} = a_{12} - a_{22}$, so the two rows differ by a constant and the two columns differ by a constant, which forces a saddle point (the row minimum of one row is also a column maximum). Since there is no saddle point, the smallest entry of a row is never the largest entry of its column.

Suppose the minimum of row 1 is $a_{11} \le a_{12}$. The minimum of row 2 cannot also be in column 1: if $a_{21} \le a_{22}$ and $a_{21} \ge a_{11}$, then $a_{11}$ is the maximum of column 1, a saddle point, while if $a_{21} < a_{11}$ then $a_{21}$, being the minimum of row 2, is the maximum of column 1, again a saddle point. So the minimum of row 2 is $a_{22} \le a_{21}$. Now $a_{11}$ is not a column maximum, so $a_{21} > a_{11}$, and $a_{22}$ is not a column maximum either, so $a_{12} > a_{22}$. Therefore
$$a_{22} - a_{21} < 0, \quad a_{11} - a_{12} < 0, \quad a_{22} - a_{12} < 0, \quad a_{11} - a_{21} < 0,$$
and $D$ is a sum of two negative numbers, hence $D < 0$. Each numerator and $D$ are negative, so each entry is positive, and each pair sums to one, so each is less than one.

The case in which row 1's minimum is $a_{12}$ follows by interchanging the two columns, which interchanges $q_1^*$ and $q_2^*$ and changes the sign of $D$. Hence all entries lie strictly between 0 and 1.
