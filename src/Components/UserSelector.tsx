import React, { useState } from "react";
import {
  Button,
  IconButton,
  Popover,
  Typography,
  Box,
} from "@mui/material";
import { Add, Remove, People, ArrowDropDown, ArrowDropUp } from "@mui/icons-material";

type UserCategory = {
  label: string;
  description?: string;
  initialCount?: number;
};

type UserSelectorProps = {
  categories: UserCategory[];
  onDone?: (result: Record<string, number>) => void;
};

const UserSelector: React.FC<UserSelectorProps> = ({ categories, onDone }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [counts, setCounts] = useState<Record<string, number>>(
    () =>
      categories.reduce(
        (acc, cat) => ({
          ...acc,
          [cat.label]: cat.initialCount ?? 0,
        }),
        {}
      )
  );

  const open = Boolean(anchorEl);
  const totalUsers = Object.values(counts).reduce((a, b) => a + b, 0);

  const handleCountChange = (label: string, delta: number) => {
    setCounts((prev) => ({
      ...prev,
      [label]: Math.max(0, (prev[label] ?? 0) + delta),
    }));
  };

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => setAnchorEl(null);

  return (
    <div>
      {/* Trigger Button */}
      <Button
        onClick={handleClick}
        startIcon={<People className="text-gray-500" />}
        endIcon={open ? <ArrowDropUp className="text-gray-500" /> : <ArrowDropDown className="text-gray-500" />}
      >
        <span className="text-gray-500">{totalUsers} </span>
      </Button>

      {/* Popover Menu */}
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <Box sx={{ width: 250, px: 2, py: 1 }}>
          {categories.map((cat, index) => (
            <React.Fragment key={cat.label}>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                py={1}
              >
                <Box>
                  <Typography variant="body1">{cat.label}</Typography>
                  {cat.description && (
                    <Typography variant="caption" color="text.secondary">
                      {cat.description}
                    </Typography>
                  )}
                </Box>
                <Box display="flex" alignItems="center" gap={1}>
                  <IconButton
                    size="small"
                    onClick={() => handleCountChange(cat.label, -1)}
                    disabled={counts[cat.label] === 0}
                  >
                    <Remove fontSize="small" />
                  </IconButton>
                  <Typography className="text-gray-600">{counts[cat.label]}</Typography>
                  <IconButton
                    size="small"
                    onClick={() => handleCountChange(cat.label, 1)}
                  >
                    <Add fontSize="small" />
                  </IconButton>
                </Box>
              </Box>
              {index < categories.length - 1 }
            </React.Fragment>
          ))}

          {/* Actions */}
          <Box display="flex" justifyContent="right" mt={1}>
            <Button size="small" onClick={handleClose} sx={{ mr: 1 }}>
              Cancel
            </Button>
            <Button
              size="small"
              onClick={() => {
                onDone?.(counts);
                handleClose();
              }}
            >
              Done
            </Button>
          </Box>
        </Box>
      </Popover>
    </div>
  );
};

export default UserSelector;
