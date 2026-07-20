Feature: Insurance Business Workflow

  @insurance @hard
  Scenario: End-to-end insurance workflow with API and UI
    Given a temporary owner and car exist in the system
    When I create an insurance policy for the car via API
    Then the car insurance should be valid during the policy period
    And the car insurance should be invalid outside the policy period
    When I create a claim for the car via API
    And I view the car history in the UI
    Then the history should contain the policy entry
    And the history should contain the claim entry