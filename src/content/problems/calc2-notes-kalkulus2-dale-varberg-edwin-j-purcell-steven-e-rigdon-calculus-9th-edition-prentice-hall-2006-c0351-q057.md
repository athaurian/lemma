---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q057
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 57
question_label: '57'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 356 / book p. 347)
has_diagram: false
---
## Problem

Our graphing experience so far has been restricted to using standard (linear) coordinate spacings. When working with exponential and logarithmic functions it may be more instructive to use logarithmic and log-log scales. We explore these techniques in Problems 57 and 58.

57. On a single set of axes, use your calculator to draw the graphs of $y = 2^x$, $y = 3^x$, and $y = 4^x$ over the interval $0 < x < 4$. Do the same for the inverse functions $y = \log_2 x$, $y = \log_3 x$, and $y = \log_4 x$. If we use a computer graphing program that permits the use of semilog axes (a logarithmic scale on the y-axis and a normal scale on the x-axis) to graph the functions $y = 2^x$, $y = 3^x$, and $y = 4^x$ over the region $-5 < x < 5$ (Figure 3), we get three lines.

(a) Identify each of the lines in Figure 3.

(b) Noting that, if $y = Cb^x$ then $\ln y = \ln C + x\ln b$, explain why all the curves in Figure 3 are lines through the point $(0, 1)$.

(c) Based on the semilog plot given by Figure 4, determine the $C$ and $b$ in the equation $y = Cb^x$.

Figure description: Figure 3 is a semilog plot with a logarithmic y-axis (labeled 0.01, 0.1, 1, 10, 100) and a linear x-axis from about $-4$ to $4$, showing three straight lines that all pass through $(0,1)$, the steepest being the graph of $y = 4^x$, the middle one $y = 3^x$, and the shallowest $y = 2^x$. Figure 4 is a semilog plot with y-axis labels $4, 6, 8, 10$ and x-axis ticks at $0.2, 0.4, 0.6, 0.8, 1$, showing a single straight line that starts near $(0, 3)$ and rises to about $(1, 14)$.

## Hint

On semilog axes an exponential $y = Cb^x$ becomes the line $\ln y = \ln C + x\ln b$: its slope is $\ln b$ and its intercept is $\ln C$.

## Solution

**(a)** On semilog axes, $y = b^x$ is the line $\ln y = x\ln b$, whose slope is $\ln b$. Since $2 < 3 < 4$, we have $\ln 2 < \ln 3 < \ln 4$. So the shallowest line is $y = 2^x$, the middle line is $y = 3^x$, and the steepest line is $y = 4^x$.

**(b)** For $y = Cb^x$, taking logarithms gives $\ln y = \ln C + x\ln b$, a line with intercept $\ln C$ at $x = 0$. For the curves in Figure 3, $C = 1$ (the functions are $2^x$, $3^x$, $4^x$), so $\ln C = 0$ and the lines all pass through $(0, 1)$, the point where $y = 1$.

**(c)** In Figure 4, the line crosses $x = 0$ at about $y = 3$, so $\ln C = \ln 3$ and $C \approx 3$. Reading a second point, the line reaches $y \approx 10$ at about $x = 0.7$, so

$$\ln b = \frac{\ln 10 - \ln 3}{0.7} \approx \frac{2.303 - 1.099}{0.7} \approx 1.72, \qquad b \approx 5.6.$$

With the reading uncertainty of a printed sketch, the intended equation is approximately

$$y \approx 3\cdot 5^x.$$

(Readings from the printed graph are approximate; the method, not the last digit, is the point.)
