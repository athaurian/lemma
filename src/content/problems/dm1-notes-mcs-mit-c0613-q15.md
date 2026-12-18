---
id: "dm1-notes-mcs-mit-c0613-q15"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 15
question_label: "14.15"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0613-q15.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 651-652)"
has_diagram: false
---

## Problem

There is a bug on the edge of a 1-meter rug. The bug wants to cross to the other side of the rug. It crawls at 1 cm per second. However, at the end of each second, a malicious first-grader named Mildred Anderson stretches the rug by 1 meter. Assume that her action is instantaneous and the rug stretches uniformly. Thus, here's what happens in the first few seconds:

- The bug walks 1 cm in the first second, so 99 cm remain ahead.
- Mildred stretches the rug by 1 meter, which doubles its length. So now there are 2 cm behind the bug and 198 cm ahead.
- The bug walks another 1 cm in the next second, leaving 3 cm behind and 197 cm ahead.
- Then Mildred strikes, stretching the rug from 2 meters to 3 meters. So there are now $3 \cdot (3/2) = 4.5$ cm behind the bug and $197 \cdot (3/2) = 295.5$ cm ahead.
- The bug walks another 1 cm in the third second, and so on.

Your job is to determine this poor bug's fate.

(a) During second $i$, what fraction of the rug does the bug cross?

(b) Over the first $n$ seconds, what fraction of the rug does the bug cross altogether? Express your answer in terms of the Harmonic number $H_n$.

(c) The known universe is thought to be about $3 \cdot 10^{10}$ light years in diameter. How many universe diameters must the bug travel to get to the end of the rug? (This distance is NOT the inflated distance caused by the stretching but only the actual walking done by the bug).

## Hint

At the start of second $i$ the rug is $i$ meters long. Uniform stretching preserves the fraction of the rug already covered, so fractions of the rug crossed add and the bug arrives when the total reaches 1. For (c) solve $H_n = 100$ approximately with $H_n \approx \ln n + \gamma$.

## Solution

(a) At the start of second $i$ the rug has been stretched $i-1$ times, so it is $i$ meters $= 100i$ cm long. The bug covers 1 cm, a fraction $\boxed{\dfrac{1}{100i}}$ of the rug.

(b) Because stretching is uniform, the fraction of the rug behind the bug is unchanged by a stretch. The fractions crossed therefore add:

$$\sum_{i=1}^{n} \frac{1}{100i} = \boxed{\frac{H_n}{100}}.$$

The bug reaches the far edge when $\frac{H_n}{100} \ge 1$, that is, when $H_n \ge 100$. Since $H_n \to \infty$, the bug does eventually get across.

(c) The least $n$ with $H_n \ge 100$ is $n \approx e^{100-\gamma} \approx 1.51 \times 10^{43}$, so the bug walks $n$ cm $\approx 1.51 \times 10^{41}$ m. A universe diameter is $3\times10^{10}$ light years $\approx 2.84\times 10^{26}$ m, so the bug walks about

$$\frac{1.51\times10^{41}}{2.84\times10^{26}} \approx \boxed{5.3\times 10^{14}}$$

universe diameters. The bug does cross the rug, but only after an absurd amount of walking.
