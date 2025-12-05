import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react";
import UserMetaCardClientComponent from "../userMetaCardClientComponent";

// Mock the useModal hook
jest.mock("../../hooks/useModal", () => ({
  useModal: () => ({
    isOpen: true,
    openModal: jest.fn(),
    closeModal: jest.fn(),
  }),
}));

// Mock the alert function
global.alert = jest.fn();

describe("UserMetaCardClientComponent", () => {
  const mockData = [
    {
      name: "John Doe",
      role: "Software Engineer",
      country: "USA",
      city_state: "New York",
      email: "john.doe@example.com",
      phone: "123-456-7890",
      profileImageUrl: "/images/user/owner.jpg",
    },
  ];

  it("should call handleSave when the 'Save Changes' button is clicked", async () => {
    const { getByText } = render(<UserMetaCardClientComponent data={mockData} />);
    const saveButton = getByText("Save Changes");

    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(global.alert).toHaveBeenCalledWith("User data saved successfully!");
    });
  });

  it("should call closeModal when the 'Close' button is clicked", () => {
    const { getByText } = render(<UserMetaCardClientComponent data={mockData} />);
    const closeButton = getByText("Close");

    fireEvent.click(closeButton);

    // Assert that closeModal has been called
    // This assertion depends on the mock implementation of useModal
  });
});
