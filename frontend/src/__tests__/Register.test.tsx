import { render, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom"; 
import { screen } from "@testing-library/dom"; 
import Register from "../components/Register";
// import axios from "axios";
import { apiBackend } from "../api";

jest.mock("axios");
jest.mock("../api");
// const mockedAxios = axios as jest.Mocked<typeof axios>;

test("shows error when email is already taken", async () => {
  (apiBackend.post as jest.Mock).mockRejectedValueOnce({
    response: {
      status: 422,
      data: { errors: { email: ["The email has already been taken."] } }
    }
  });

  render(<Register />);

  fireEvent.change(screen.getByPlaceholderText(/name/i), {
    target: { value: "Alice" },
  });
  fireEvent.change(screen.getByPlaceholderText(/email/i), {
    target: { value: "existing@example.com" },
  });
  fireEvent.change(screen.getByPlaceholderText(/password/i), {
    target: { value: "secret123" },
  });

  fireEvent.click(screen.getByRole("button", { name: /register/i }));

  await waitFor(() => {
    expect(screen.getByText(/email has already been taken/i)).toBeInTheDocument();
  });
});

