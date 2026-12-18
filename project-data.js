const projects = {
  "ppi": [
    [
      "What was the reporting need?",
      "SABIC’s Process Performance Indicator (PPI) initiative aimed to make delays, bottlenecks and data-quality issues easier to investigate. The Wave 3 dashboards tracked specific steps in business processes.",
      "<dl><dt>Asset maintenance</dt><dd>How long does it take for a maintenance notification to become a work order?</dd><dt>Asset operations</dt><dd>How does actual production quantity compare with the business plan?</dd><dt>General accounting</dt><dd>Which indicators did the dashboards track? Examples included manual journal entries and payment success.</dd></dl>"
    ],
    [
      "Where did I contribute?",
      "I gathered business requirements, analyzed processes, developed reports and contributed to user acceptance testing. These were my responsibilities within the wider project.",
      "<ol class=\"flow\"><li>Gather requirements</li><li>Analyze the process</li><li>Develop reports</li><li>Test with users</li></ol>"
    ],
    [
      "What did I deliver and check?",
      "As an SAP Analytics Cloud consultant, I contributed to report development and user acceptance testing. ",
      "<dl><dt>Deliverable</dt><dd>PPI reports</dd><dt>Validation</dt><dd>User acceptance testing</dd></dl>"
    ]
  ],
  "retail": [
    [
      "Do subscribers spend more per purchase?",
      "The sample contains 3,900 purchase records. Comparing the average purchase in each group gives each transaction equal weight.",
      "<figure><figcaption>Average purchase in USD</figcaption><div class=\"pair\"><span>Subscribers</span><b>$59.49</b></div><div class=\"track\"><div style=\"width:99.15%\"></div></div><div class=\"pair\"><span>Non-subscribers</span><b>$59.87</b></div><div class=\"track\"><div style=\"width:99.78%\"></div></div><small>Scale $0–$60 · Source CSV</small></figure>"
    ],
    [
      "How does SQL answer it?",
      "Group purchases by subscription status. COUNT gives the denominator, AVG the typical spend as an arithmetic mean, and SUM the group total.",
      "<pre><code>SELECT subscription_status,\n       COUNT(*) AS purchases,\n       AVG(purchase_amount) AS mean_usd,\n       SUM(purchase_amount) AS total_usd\nFROM customer\nGROUP BY subscription_status;</code></pre>"
    ],
    [
      "Why is total revenue different?",
      "Non-subscribers account for 2,847 purchases and subscribers for 1,053. The much larger group contributes more total revenue even though the two averages are close.",
      "<figure><figcaption>Total purchase value in USD</figcaption><div class=\"pair\"><span>Subscribers</span><b>$62,645</b></div><div class=\"track\"><div style=\"width:34.8%\"></div></div><div class=\"pair\"><span>Non-subscribers</span><b>$170,436</b></div><div class=\"track\"><div style=\"width:94.69%\"></div></div><small>Scale $0–$180,000 · Source CSV</small></figure>"
    ],
    [
      "What can we conclude?",
      "In this sample, subscribers spent about $0.37 less per purchase, calculated before rounding. This descriptive comparison cannot establish the effect of subscribing.",
      "<dl><dt>Python</dt><dd>Prepare the shopping data</dd><dt>SQL</dt><dd>Compare customer groups</dd><dt>Power BI</dt><dd>Explore the results</dd></dl>"
    ]
  ]
};
