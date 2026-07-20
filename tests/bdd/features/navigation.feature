Feature: Global navigation
  The app navigation should let users move across the main pages.

  Scenario: Navigate from About to Owners
    Given I open the about page
    When I use the top navigation to go to the owners page
    Then the owners page should be visible

  Scenario: Navigate from Owners to Cars after toggling dark mode
    Given I open the owners page
    When I toggle dark mode from the navigation
    And I use the top navigation to go to the cars page
    Then the cars page should be visible

