---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex65"
question_number: 14
question_label: "T4"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q22.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 407 / book p. 393)"
rubric_files: []
has_diagram: false
---

## Problem

T4. Pathfinder is an experimental, lightweight, remotely piloted, solar-powered aircraft that was used in a series of experiments by NASA to determine the feasibility of applying solar power for long-duration, high-altitude flights. In August 1997 Pathfinder recorded the data in the accompanying table relating altitude $H$ and temperature $T$. Show that a linear model is reasonable by plotting the data, and then find the least squares line $H = H_0 + kT$ of best fit.

| Altitude $H$ (thousands of feet) | 15 | 20 | 25 | 30 | 35 | 40 | 45 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Temperature $T$ ($^\circ$C) | 4.5 | -5.9 | -16.1 | -27.6 | -39.8 | -50.2 | -62.9 |

## Hint

Treat $H$ as the response and $T$ as the predictor, and solve the normal equations for the line $H = H_0 + kT$.

## Solution

Here $n = 7$, $\sum T = -198$, $\sum H = 210$, $\sum T^2 = 9136.52$, and $\sum TH = -7512.5$. The normal equations are
$$\begin{aligned} 7H_0 - 198k &= 210 \\ -198H_0 + 9136.52k &= -7512.5 \end{aligned}$$
whose solution is $H_0 \approx 17.42$ and $k \approx -0.4447$. Thus
$$H \approx 17.42 - 0.4447\,T.$$
Altitude and temperature are strongly and negatively related, and the line tracks the table closely, for example $H = 25$ at $T = -16.1$ is predicted as $17.42 + 7.16 \approx 24.58$.
