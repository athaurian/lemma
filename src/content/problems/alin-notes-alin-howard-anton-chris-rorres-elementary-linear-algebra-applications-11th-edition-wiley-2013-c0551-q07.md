---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.2, Exercise Set 10.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es102"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 553 / book p. 539)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the problems posed in the following three epigrams, which appear in a collection entitled "The Greek Anthology," compiled in part by a scholar named Metrodorus around A.D. 500. Some of its 46 mathematical problems are believed to date as far back as 600 B.C. [Note: Before solving parts (a) and (c), you will have to formulate the question.]

(a) I desire my two sons to receive the thousand staters of which I am possessed, but let the fifth part of the legitimate one's share exceed by ten the fourth part of what falls to the illegitimate one.

(b) Make me a crown weighing sixty minae, mixing gold and brass, and with them tin and much-wrought iron. Let the gold and brass together form two-thirds, the gold and tin together three-fourths, and the gold and iron three-fifths. Tell me how much gold you must put in, how much brass, how much tin, and how much iron, so as to make the whole crown weigh sixty minae.

(c) First person: I have what the second has and the third of what the third has. Second person: I have what the third has and the third of what the first has. Third person: And I have ten minae and the third of what the second has.

## Hint

Introduce one unknown per quantity and translate each sentence into an equation. In (b) keep the total weight as the fourth equation.

## Solution

(a) Let $L$ be the legitimate son's share and $I$ the illegitimate son's share. The two conditions are
$$L + I = 1000, \qquad \frac{L}{5} = \frac{I}{4} + 10.$$
From the second, $L = \frac{5I}{4} + 50$. Substituting into the first gives $\frac{9I}{4} + 50 = 1000$, so $I = \frac{3800}{9}$ and $L = \frac{5200}{9}$, that is, about 577.78 and 422.22 staters.

(b) Let $g$ be the amount of gold, and $b$ the amount of brass.

Let $t$ be the amount of tin, and $i$ the amount of iron. Then
$$\begin{aligned} g + b + t + i &= 60, \\ g + b &= 40, \\ g + t &= 45, \\ g + i &= 36. \end{aligned}$$
Adding the last three equations gives $3g + (b + t + i) = 121$, while the first equation says $g + (b + t + i) = 60$. Subtracting the latter gives $2g = 61$, so $g = \frac{61}{2} = 30.5$, and then $b = 9.5$, $t = 14.5$, $i = 5.5$ minae.

(c) Let the three shares be $x$, $y$, $z$. The statements say
$$x = y + \frac{z}{3}, \qquad y = z + \frac{x}{3}, \qquad z = 10 + \frac{y}{3}.$$
From the last, $y = 3z - 30$. From the second, $x = 3(y - z) = 3(2z - 30) = 6z - 90$. Substituting into the first,
$$6z - 90 = 3z - 30 + \frac{z}{3},$$
so $\frac{8z}{3} = 60$ and $z = \frac{45}{2}$. Then $y = \frac{75}{2}$ and $x = 45$. The shares are 45, 37.5, and 22.5 minae.
